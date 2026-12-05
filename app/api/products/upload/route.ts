import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { hasAdminSession } from "@/lib/admin-session";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const BUCKET = "product-images";

function getStorageConfig() {
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY?.trim();
  const endpoint = process.env.AWS_ENDPOINT_URL_S3?.trim();
  const region = process.env.AWS_REGION?.trim();
  if (!accessKeyId || !secretAccessKey || !endpoint || !region) {
    const missing = [
      !accessKeyId && "AWS_ACCESS_KEY_ID",
      !secretAccessKey && "AWS_SECRET_ACCESS_KEY",
      !endpoint && "AWS_ENDPOINT_URL_S3",
      !region && "AWS_REGION",
    ].filter((name): name is string => Boolean(name));
    throw new Error(`Missing product image storage environment variables: ${missing.join(", ")}`);
  }

  return {
    accessKeyId,
    secretAccessKey,
    endpoint: endpoint.replace(/\/$/, ""),
    region,
  };
}

export async function POST(request: Request) {
  try {
    if (!hasAdminSession(request)) {
      return Response.json({ error: "Owner sign-in is required." }, { status: 401 });
    }
  } catch (error) {
    console.error("Failed to verify the owner session", error);
    return Response.json({ error: "Owner access is not configured." }, { status: 503 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "A valid image file is required." }, { status: 400 });
  }

  const file = formData.get("image");
  if (!(file instanceof File)) {
    return Response.json({ error: "A valid image file is required." }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return Response.json({ error: "Only image files are allowed." }, { status: 400 });
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return Response.json({ error: "Image files must be 5 MB or smaller." }, { status: 400 });
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  const safeExtension = extension && /^[a-z0-9]{1,5}$/.test(extension) ? `.${extension}` : "";
  const key = `products/${randomUUID()}${safeExtension}`;

  try {
    const storage = getStorageConfig();
    const s3 = new S3Client({
      region: storage.region,
      endpoint: storage.endpoint,
      credentials: {
        accessKeyId: storage.accessKeyId,
        secretAccessKey: storage.secretAccessKey,
      },
      forcePathStyle: true,
    });
    await s3.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: new Uint8Array(await file.arrayBuffer()),
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    }));

    return Response.json({ url: `${storage.endpoint}/${BUCKET}/${encodeURI(key)}`, key }, { status: 201 });
  } catch (error) {
    console.error("Failed to upload the product image", error);
    return Response.json({ error: "The image could not be uploaded." }, { status: 503 });
  }
}
