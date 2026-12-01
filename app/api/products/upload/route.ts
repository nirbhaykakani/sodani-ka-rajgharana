import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { hasAdminSession } from "@/lib/admin-session";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const BUCKET = "product-images";

function getPublicImageUrl(key: string) {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3?.replace(/\/$/, "");
  if (!endpoint) throw new Error("Product image storage is not configured");
  return `${endpoint}/${BUCKET}/${encodeURI(key)}`;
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
    const s3 = new S3Client({ forcePathStyle: true });
    await s3.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: new Uint8Array(await file.arrayBuffer()),
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    }));

    return Response.json({ url: getPublicImageUrl(key), key }, { status: 201 });
  } catch (error) {
    console.error("Failed to upload the product image", error);
    return Response.json({ error: "The image could not be uploaded." }, { status: 503 });
  }
}
