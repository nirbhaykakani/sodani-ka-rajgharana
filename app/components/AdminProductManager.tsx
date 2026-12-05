"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import type { Product } from "@/lib/catalog";

type ProductForm = Omit<Product, "id" | "price" | "stockQuantity"> & {
  price: string;
  stockQuantity: string;
};

const copy = {
  en: {
    administration: "ADMINISTRATION",
    title: "Manage products",
    description: "Add, update, and remove items from the storefront.",
    productName: "Product name",
    category: "Category",
    categoryPlaceholder: "Choose or enter a category",
    price: "Price (₹)",
    stockQuantity: "Stock quantity",
    imageUrl: "Image URL (optional)",
    uploadImage: "Upload product image",
    uploadingImage: "Uploading image…",
    chooseImage: "Choose an image",
    imageHint: "Image file · Up to 5 MB",
    browse: "Browse",
    addProduct: "Add product",
    saveChanges: "Save changes",
    cancel: "Cancel",
    saved: "Changes saved.",
    currentProducts: "Current products",
    loadingProducts: "Loading products…",
    noProducts: "No products have been added yet.",
    productImage: "Product image",
    stock: "Stock",
    edit: "Edit",
    delete: "Delete",
    confirmDelete: (name: string) => `Delete "${name}"?`,
    errors: {
      load: "Products could not be loaded. Please try again.",
      save: "The product could not be saved. Please try again.",
      upload: "The image could not be uploaded.",
      delete: "The product could not be deleted. Please try again.",
    },
  },
  hi: {
    administration: "प्रशासन",
    title: "उत्पाद प्रबंधन",
    description: "स्टोर में उत्पाद जोड़ें, अपडेट करें या हटाएँ।",
    productName: "उत्पाद का नाम",
    category: "श्रेणी",
    categoryPlaceholder: "श्रेणी चुनें या दर्ज करें",
    price: "कीमत (₹)",
    stockQuantity: "स्टॉक की मात्रा",
    imageUrl: "इमेज URL (वैकल्पिक)",
    uploadImage: "उत्पाद की तस्वीर अपलोड करें",
    uploadingImage: "तस्वीर अपलोड हो रही है…",
    chooseImage: "तस्वीर चुनें",
    imageHint: "इमेज फ़ाइल · अधिकतम 5 MB",
    browse: "ब्राउज़ करें",
    addProduct: "उत्पाद जोड़ें",
    saveChanges: "बदलाव सहेजें",
    cancel: "रद्द करें",
    saved: "बदलाव सहेज दिए गए।",
    currentProducts: "मौजूदा उत्पाद",
    loadingProducts: "उत्पाद लोड हो रहे हैं…",
    noProducts: "अभी तक कोई उत्पाद नहीं जोड़ा गया है।",
    productImage: "उत्पाद की तस्वीर",
    stock: "स्टॉक",
    edit: "संपादित करें",
    delete: "हटाएँ",
    confirmDelete: (name: string) => `क्या आप "${name}" को हटाना चाहते हैं?`,
    errors: {
      load: "उत्पाद लोड नहीं हो सके। कृपया फिर से प्रयास करें।",
      save: "उत्पाद सहेजा नहीं जा सका। कृपया फिर से प्रयास करें।",
      upload: "तस्वीर अपलोड नहीं हो सकी।",
      delete: "उत्पाद हटाया नहीं जा सका। कृपया फिर से प्रयास करें।",
    },
  },
} as const;

type ProductManagerError = keyof typeof copy.en.errors;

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

export default function AdminProductManager({ language }: { language: "en" | "hi" }) {
  const t = copy[language];
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorKey, setErrorKey] = useState<ProductManagerError | null>(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyProductForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedImageName, setSelectedImageName] = useState("");
  const error = errorKey ? t.errors[errorKey] : "";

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
        if (active) setErrorKey("load");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorKey(null);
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
      setErrorKey("save");
    }
  }

  async function handleImageUpload(file: File) {
    setErrorKey(null);
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("image", file);
      const response = await fetch("/api/products/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Product image upload failed");
      const uploaded = await response.json() as { url: string };
      setForm((current) => ({ ...current, image: uploaded.url }));
    } catch {
      setErrorKey("upload");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(t.confirmDelete(product.name))) return;
    setErrorKey(null);
    setSaved(false);
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Product delete request failed");
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setSaved(true);
    } catch {
      setErrorKey("delete");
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
          <p className="admin-eyebrow">{t.administration}</p>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </div>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          {t.productName}
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label>
          {t.category}
          <input
            list="admin-product-categories"
            placeholder={t.categoryPlaceholder}
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          />
          <datalist id="admin-product-categories">
            {suggestedCategories.map((category) => <option key={category} value={category} />)}
          </datalist>
        </label>
        <label>
          {t.price}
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
          {t.stockQuantity}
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
          {t.imageUrl}
          <input
            type="url"
            value={form.image}
            onChange={(event) => setForm({ ...form, image: event.target.value })}
          />
        </label>
        <div className="product-image-field">
          <span className="product-image-field-label">{t.uploadImage}</span>
          <label className={`product-image-upload${uploadingImage ? " is-uploading" : ""}`}>
            <span className="product-image-upload-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4h14v-4" />
              </svg>
            </span>
            <span className="product-image-upload-copy">
              <strong aria-live="polite">
                {uploadingImage ? t.uploadingImage : selectedImageName || t.chooseImage}
              </strong>
              <span id="admin-image-upload-hint">{t.imageHint}</span>
            </span>
            <span className="product-image-browse">{t.browse}</span>
            <input
              type="file"
              accept="image/*"
              aria-label={t.uploadImage}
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
            {editingId ? t.saveChanges : t.addProduct}
          </button>
          {editingId && (
            <button className="text-button" type="button" onClick={cancelEditing}>{t.cancel}</button>
          )}
        </div>
      </form>

      {(error || saved) && (
        <p className={error ? "admin-feedback is-error" : "admin-feedback"} role={error ? "alert" : "status"}>
          {error || t.saved}
        </p>
      )}

      <h2 className="admin-products-title">{t.currentProducts}</h2>
      {loading ? (
        <p className="catalog-empty">{t.loadingProducts}</p>
      ) : products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.image
                  ? <Image src={product.image} alt={product.name} width={600} height={800} unoptimized />
                  : <span>{product.category || t.productImage}</span>}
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
                <p className="admin-stock">{t.stock}: {product.stockQuantity}</p>
                <div className="admin-product-actions">
                  <button type="button" onClick={() => startEditing(product)}>{t.edit}</button>
                  <button type="button" onClick={() => void handleDelete(product)}>{t.delete}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="catalog-empty">{t.noProducts}</p>
      )}
    </section>
  );
}
