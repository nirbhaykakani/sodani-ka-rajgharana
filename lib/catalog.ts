export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  stockQuantity: number;
};

export type ProductInput = Omit<Product, "id">;

export function parseProductInput(value: unknown): ProductInput | null {
  if (!value || typeof value !== "object") return null;

  const product = value as Record<string, unknown>;
  if (
    typeof product.name !== "string"
    || typeof product.category !== "string"
    || typeof product.price !== "number"
    || !Number.isFinite(product.price)
    || typeof product.image !== "string"
    || typeof product.stockQuantity !== "number"
    || !Number.isInteger(product.stockQuantity)
  ) {
    return null;
  }

  const name = product.name.trim();
  const category = product.category.trim();
  const image = product.image.trim();
  if (
    !name
    || name.length > 180
    || !category
    || category.length > 80
    || product.price <= 0
    || product.price > 9999999999.99
    || image.length > 2048
    || product.stockQuantity < 0
    || product.stockQuantity > 2147483647
  ) {
    return null;
  }

  if (image) {
    try {
      const url = new URL(image);
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    } catch {
      return null;
    }
  }

  return { name, category, price: product.price, image, stockQuantity: product.stockQuantity };
}
