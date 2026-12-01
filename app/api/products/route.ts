import { randomUUID } from "node:crypto";
import { hasAdminSession } from "@/lib/admin-session";
import { getDatabasePool } from "@/lib/db";
import { parseProductInput, type Product } from "@/lib/catalog";

type ProductRow = Omit<Product, "price"> & { price: string | number };

function serializeProduct(row: ProductRow): Product {
  return { ...row, price: Number(row.price) };
}

export async function GET() {
  try {
    const { rows } = await getDatabasePool().query<ProductRow>(
      `SELECT id::text, name, category, price::float8 AS price, image,
              stock_quantity AS "stockQuantity"
       FROM products
       ORDER BY created_at DESC, id DESC`,
    );
    return Response.json(rows.map(serializeProduct));
  } catch (error) {
    console.error("Failed to load the product catalog", error);
    return Response.json({ error: "The product catalog is unavailable." }, { status: 503 });
  }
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
      `INSERT INTO products (id, name, category, price, image, stock_quantity)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id::text, name, category, price::float8 AS price, image,
                 stock_quantity AS "stockQuantity"`,
      [randomUUID(), product.name, product.category, product.price, product.image, product.stockQuantity],
    );
    return Response.json(serializeProduct(rows[0]), { status: 201 });
  } catch (error) {
    console.error("Failed to create a product", error);
    return Response.json({ error: "The product could not be saved." }, { status: 503 });
  }
}
