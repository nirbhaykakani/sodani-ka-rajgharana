import { hasAdminSession } from "@/lib/admin-session";
import { getDatabasePool } from "@/lib/db";
import { parseProductInput, type Product } from "@/lib/catalog";

type ProductRow = Omit<Product, "price"> & { price: string | number };

function serializeProduct(row: ProductRow): Product {
  return { ...row, price: Number(row.price) };
}

function isProductId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}

function ownerAccessError(request: Request) {
  try {
    return hasAdminSession(request)
      ? null
      : Response.json({ error: "Owner sign-in is required." }, { status: 401 });
  } catch (error) {
    console.error("Failed to verify the owner session", error);
    return Response.json({ error: "Owner access is not configured." }, { status: 503 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const accessError = ownerAccessError(request);
  if (accessError) return accessError;

  const { id } = await params;
  if (!isProductId(id)) {
    return Response.json({ error: "Product ID is invalid." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON product is required." }, { status: 400 });
  }

  const product = parseProductInput(body);
  if (!product) {
    return Response.json({ error: "Product details are invalid." }, { status: 400 });
  }

  try {
    const { rows } = await getDatabasePool().query<ProductRow>(
      `UPDATE products
       SET name = $2, category = $3, price = $4, image = $5,
           stock_quantity = $6, updated_at = NOW()
       WHERE id = $1::uuid
       RETURNING id::text, name, category, price::float8 AS price, image,
                 stock_quantity AS "stockQuantity"`,
      [id, product.name, product.category, product.price, product.image, product.stockQuantity],
    );
    if (!rows[0]) {
      return Response.json({ error: "Product not found." }, { status: 404 });
    }
    return Response.json(serializeProduct(rows[0]));
  } catch (error) {
    console.error("Failed to update a product", error);
    return Response.json({ error: "The product could not be updated." }, { status: 503 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const accessError = ownerAccessError(request);
  if (accessError) return accessError;

  const { id } = await params;
  if (!isProductId(id)) {
    return Response.json({ error: "Product ID is invalid." }, { status: 400 });
  }

  try {
    const result = await getDatabasePool().query(
      "DELETE FROM products WHERE id = $1::uuid",
      [id],
    );
    if (result.rowCount === 0) {
      return Response.json({ error: "Product not found." }, { status: 404 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete a product", error);
    return Response.json({ error: "The product could not be deleted." }, { status: 503 });
  }
}
