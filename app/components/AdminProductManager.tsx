"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import type { Product } from "@/lib/catalog";

type ProductForm = Omit<Product, "id" | "price" | "stockQuantity"> & {
  price: string;
  stockQuantity: string;
};

const emptyProductForm: ProductForm = {
  name: "",
  category: "",
  price: "",
  image: "",
  stockQuantity: "0",
};

const suggestedCategories = [
  "Sarees",
  "Rajputi Dresses",
  "Lehengas",
  "Suit Sets",
  "Dress Materials",
  "Dupattas",
  "Bed Covers",
  "Blanket Covers",
  "Blankets",
  "Bedsheets",
  "Curtains",
  "Sofa Covers",
];

export default function AdminProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyProductForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedImageName, setSelectedImageName] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/products", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Product request failed");
        return response.json() as Promise<Product[]>;
      })
      .then((loadedProducts) => {
        if (active) setProducts(loadedProducts);
      })
      .catch(() => {
        if (active) setError("Products could not be loaded. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaved(false);
    const details = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      image: form.image.trim(),
      stockQuantity: Number(form.stockQuantity),
    };

    try {
      const response = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });
      if (!response.ok) throw new Error("Product save request failed");
      const savedProduct = await response.json() as Product;
      setProducts((current) => editingId
        ? current.map((product) => product.id === savedProduct.id ? savedProduct : product)
        : [savedProduct, ...current]);
      setForm(emptyProductForm);
      setSelectedImageName("");
      setEditingId(null);
      setSaved(true);
    } catch {
      setError("The product could not be saved. Please try again.");
    }
  }

  async function handleImageUpload(file: File) {
    setError("");
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("image", file);
      const response = await fetch("/api/products/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Product image upload failed");
      const uploaded = await response.json() as { url: string };
      setForm((current) => ({ ...current, image: uploaded.url }));
    } catch {
      setError("The image could not be uploaded.");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setError("");
    setSaved(false);
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Product delete request failed");
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setSaved(true);
    } catch {
      setError("The product could not be deleted. Please try again.");
    }
  }

  function startEditing(product: Product) {
    setEditingId(product.id);
    setSelectedImageName("");
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      image: product.image,
      stockQuantity: String(product.stockQuantity),
    });
  }

  function cancelEditing() {
    setEditingId(null);
    setSelectedImageName("");
    setForm(emptyProductForm);
  }

  return (
    <section id="manage-products" className="product-manager admin-product-manager">
      <div className="admin-manager-heading">
        <div>
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h1>Manage products</h1>
          <p>Add, update, and remove items from the storefront.</p>
        </div>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          Product name
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label>
          Category
          <input
            list="admin-product-categories"
            placeholder="Choose or enter a category"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          />
          <datalist id="admin-product-categories">
            {suggestedCategories.map((category) => <option key={category} value={category} />)}
          </datalist>
        </label>
        <label>
          Price (₹)
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
          />
        </label>
        <label>
          Stock quantity
          <input
            required
            type="number"
            min="0"
            max="2147483647"
            step="1"
            value={form.stockQuantity}
            onChange={(event) => setForm({ ...form, stockQuantity: event.target.value })}
          />
        </label>
        <label>
          Image URL (optional)
          <input
            type="url"
            value={form.image}
            onChange={(event) => setForm({ ...form, image: event.target.value })}
          />
        </label>
        <div className="product-image-field">
          <span className="product-image-field-label">Upload product image</span>
          <label className={`product-image-upload${uploadingImage ? " is-uploading" : ""}`}>
            <span className="product-image-upload-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4h14v-4" />
              </svg>
            </span>
            <span className="product-image-upload-copy">
              <strong aria-live="polite">
                {uploadingImage ? "Uploading image…" : selectedImageName || "Choose an image"}
              </strong>
              <span id="admin-image-upload-hint">Image file · Up to 5 MB</span>
            </span>
            <span className="product-image-browse">Browse</span>
            <input
              type="file"
              accept="image/*"
              aria-label="Upload product image"
              aria-describedby="admin-image-upload-hint"
              disabled={uploadingImage}
              onChange={(event) => {
                const input = event.currentTarget;
                const file = input.files?.[0];
                input.value = "";
                if (file) {
                  setSelectedImageName(file.name);
                  void handleImageUpload(file);
                }
              }}
            />
          </label>
        </div>
        <div className="product-form-actions">
          <button className="admin-primary-button" type="submit" disabled={uploadingImage}>
            {editingId ? "Save changes" : "Add product"}
          </button>
          {editingId && (
            <button className="text-button" type="button" onClick={cancelEditing}>Cancel</button>
          )}
        </div>
      </form>

      {(error || saved) && (
        <p className={error ? "admin-feedback is-error" : "admin-feedback"} role={error ? "alert" : "status"}>
          {error || "Changes saved."}
        </p>
      )}

      <h2 className="admin-products-title">Current products</h2>
      {loading ? (
        <p className="catalog-empty">Loading products…</p>
      ) : products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.image
                  ? <Image src={product.image} alt={product.name} width={600} height={800} unoptimized />
                  : <span>{product.category || "Product image"}</span>}
              </div>
              <div className="product-details">
                {product.category && <p>{product.category}</p>}
                <h3>{product.name}</h3>
                <strong>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 2,
                  }).format(product.price)}
                </strong>
                <p className="admin-stock">Stock: {product.stockQuantity}</p>
                <div className="admin-product-actions">
                  <button type="button" onClick={() => startEditing(product)}>Edit</button>
                  <button type="button" onClick={() => void handleDelete(product)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="catalog-empty">No products have been added yet.</p>
      )}
    </section>
  );
}
