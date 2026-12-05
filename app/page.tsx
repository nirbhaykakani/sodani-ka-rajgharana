"use client";

import { type FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/catalog";
import { Analytics } from "@vercel/analytics/next"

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

const copy = {
  en: {
    announcement: "Tradition, elegance & royal style — all under one roof",
    call: "Call",
    nav: ["Collections", "Shop products", "Our Story", "Visit Store"],
    eyebrow: "Royal collection of Sehore",
    titleA: "Where tradition",
    titleB: "becomes",
    titleC: "timeless.",
    intro: "Discover exquisite fashion and elegant home furnishings, thoughtfully curated for every celebration and every home.",
    explore: "Explore collections",
    whatsapp: "Chat on WhatsApp",
    discover: "Discover our world",
    madeA: "Made for celebrations.",
    madeB: "Made for home.",
    madeIntro: "From wedding-ready ensembles to beautiful furnishings, find pieces that feel distinctly yours.",
    categories: ["Sarees", "Lehengas", "Rajputi Poshaks"],
    view: "View collection",
    shopEyebrow: "Shop our collection",
    shopTitle: "Find your next",
    shopTitleEmphasis: "favourite.",
    shopIntro: "Browse available pieces by category and contact us on WhatsApp to order.",
    allCategories: "All products",
    noProducts: "No products added yet. Check back soon or contact the store.",
    noCategoryProducts: "No products in this category yet.",
    ownerTools: "Manage products",
    hideOwnerTools: "Hide product manager",
    addProduct: "Add a product",
    editProduct: "Edit product",
    productName: "Product name",
    productCategory: "Category",
    productCategoryHint: "Optional: choose or type a category",
    productPrice: "Price (₹)",
    productStockQuantity: "Stock quantity (units)",
    stockAvailable: "Stock available",
    outOfStock: "Out of stock",
    productImage: "Image URL (optional)",
    uploadImage: "Upload product image",
    chooseImage: "Choose an image",
    imageUploadHint: "Image file · Up to 5 MB",
    browseImages: "Browse",
    uploadingImage: "Uploading image…",
    productImageError: "The image could not be uploaded.",
    saveProduct: "Save product",
    cancelEdit: "Cancel",
    orderProduct: "Order on WhatsApp",
    edit: "Edit",
    delete: "Delete",
    catalogSaved: "Product saved.",
    loadingCatalog: "Loading products…",
    checkingOwner: "Checking owner access…",
    adminPassword: "Owner password",
    signIn: "Sign in",
    signOut: "Sign out",
    catalogManagement: "Your changes are shared with all visitors.",
    invalidPassword: "That password is not correct.",
    catalogLoadError: "Products could not be loaded. Please try again later.",
    productSaveError: "The product could not be saved. Please try again.",
    productDeleteError: "The product could not be deleted. Please try again.",
    ownerSessionError: "Owner access could not be checked. Please try again.",
    fashion: ["Sarees", "Rajputi Dresses", "Lehengas", "Suit Sets", "Dress Materials", "Dupattas"],
    storyEyebrow: "Your royal destination",
    storyA: "Tradition you can wear.",
    storyB: "Comfort you can live in.",
    story: "Welcome to Sodani Ka Rajgharana, Sehore — your one-stop destination for traditional Indian fashion and premium home furnishings. We bring quality, elegance, tradition and style together under one roof.",
    premium: "Premium", premiumText: "Quality selection",
    royal: "Royal", royalText: "Traditional style",
    affordable: "Affordable", affordableText: "Honest value",
    caption: "Quality fabrics for every beautiful home",
    homeEyebrow: "Elegant living",
    homeA: "For every corner",
    homeB: "of your home.",
    home: ["Bed Covers", "Blanket Covers", "Blankets", "Bedsheets", "Curtains", "Sofa Covers"],
    visitEyebrow: "Visit our store",
    visitA: "Your royal collection",
    visitB: "awaits in Sehore.",
    address: "Address",
    addressText: ["310, Charakha Line, Sarafa Bazar,", "Sehore, Madhya Pradesh, India"],
    contact: "Contact",
    footer: ["Har Ghar Ki Shaan, Har Pehnave Mein", "Rajghrane Ki Pehchaan! 👑"],
  },
  hi: {
    announcement: "परंपरा, सुंदरता और राजसी अंदाज़ — सब एक छत के नीचे",
    call: "कॉल करें",
    nav: ["संग्रह", "उत्पाद खरीदें", "हमारी कहानी", "दुकान देखें"],
    eyebrow: "सीहोर का शाही संग्रह",
    titleA: "जहाँ परंपरा",
    titleB: "बन जाती है",
    titleC: "कालातीत।",
    intro: "हर उत्सव और हर घर के लिए चुनी हुई सुंदर भारतीय पहनावे और प्रीमियम गृह-सजावट का संग्रह।",
    explore: "संग्रह देखें",
    whatsapp: "व्हाट्सऐप पर बात करें",
    discover: "हमारी दुनिया देखें",
    madeA: "उत्सव के लिए बेहतरीन।",
    madeB: "घर के लिए सुंदर।",
    madeIntro: "शादी के लिए आकर्षक पोशाक से लेकर सुंदर गृह-सज्जा तक, अपनी पसंद का हर खास सामान यहाँ पाएँ।",
    categories: ["साड़ियाँ", "लहंगे", "राजपूती पोशाक"],
    view: "संग्रह देखें",
    shopEyebrow: "हमारा संग्रह खरीदें",
    shopTitle: "अपनी पसंद",
    shopTitleEmphasis: "चुनें।",
    shopIntro: "उपलब्ध उत्पाद श्रेणी के अनुसार देखें और ऑर्डर के लिए व्हाट्सऐप पर संपर्क करें।",
    allCategories: "सभी उत्पाद",
    noProducts: "अभी कोई उत्पाद नहीं जोड़ा गया है। जल्द वापस आएँ या दुकान से संपर्क करें।",
    noCategoryProducts: "इस श्रेणी में अभी कोई उत्पाद नहीं है।",
    ownerTools: "उत्पाद प्रबंधित करें",
    hideOwnerTools: "उत्पाद प्रबंधक छिपाएँ",
    addProduct: "उत्पाद जोड़ें",
    editProduct: "उत्पाद बदलें",
    productName: "उत्पाद का नाम",
    productCategory: "श्रेणी",
    productCategoryHint: "वैकल्पिक: श्रेणी चुनें या लिखें",
    productPrice: "कीमत (₹)",
    productStockQuantity: "स्टॉक की मात्रा (इकाइयाँ)",
    stockAvailable: "उपलब्ध स्टॉक",
    outOfStock: "स्टॉक खत्म",
    productImage: "तस्वीर का URL (वैकल्पिक)",
    uploadImage: "उत्पाद की तस्वीर अपलोड करें",
    chooseImage: "तस्वीर चुनें",
    imageUploadHint: "5 MB तक की इमेज फ़ाइल",
    browseImages: "ब्राउज़ करें",
    uploadingImage: "तस्वीर अपलोड हो रही है…",
    productImageError: "तस्वीर अपलोड नहीं हो सकी।",
    saveProduct: "उत्पाद सहेजें",
    cancelEdit: "रद्द करें",
    orderProduct: "व्हाट्सऐप पर ऑर्डर करें",
    edit: "बदलें",
    delete: "हटाएँ",
    catalogSaved: "उत्पाद सहेजा गया।",
    loadingCatalog: "उत्पाद लोड हो रहे हैं…",
    checkingOwner: "दुकान-मालिक की पहुँच जाँची जा रही है…",
    adminPassword: "दुकान-मालिक का पासवर्ड",
    signIn: "साइन इन करें",
    signOut: "साइन आउट करें",
    catalogManagement: "आपके बदलाव सभी आगंतुकों को दिखाई देंगे।",
    invalidPassword: "यह पासवर्ड सही नहीं है।",
    catalogLoadError: "उत्पाद लोड नहीं हो सके। कृपया बाद में फिर प्रयास करें।",
    productSaveError: "उत्पाद सहेजा नहीं जा सका। कृपया फिर प्रयास करें।",
    productDeleteError: "उत्पाद हटाया नहीं जा सका। कृपया फिर प्रयास करें।",
    ownerSessionError: "दुकान-मालिक की पहुँच जाँची नहीं जा सकी। कृपया फिर प्रयास करें।",
    fashion: ["साड़ियाँ", "राजपूती ड्रेस", "लहंगे", "सूट सेट", "ड्रेस मैटीरियल", "दुपट्टे"],
    storyEyebrow: "आपका शाही ठिकाना",
    storyA: "वो परंपरा जो पहनने में हो।",
    storyB: "वो आराम जो घर में हो।",
    story: "सीहोर में सोडानी का राजघराना में आपका स्वागत है — परंपरागत भारतीय फैशन और प्रीमियम गृह-सज्जा का संपूर्ण ठिकाना। हम गुणवत्ता, सुंदरता, परंपरा और आधुनिक शैली को एक साथ लेकर आते हैं।",
    premium: "प्रीमियम", premiumText: "उत्तम गुणवत्ता",
    royal: "राजसी", royalText: "पारंपरिक शैली",
    affordable: "उचित", affordableText: "सही कीमत",
    caption: "हर सुंदर घर के लिए उत्तम वस्त्र",
    homeEyebrow: "शानदार जीवन",
    homeA: "आपके घर के",
    homeB: "हर कोने के लिए।",
    home: ["बेड कवर", "ब्लैंकेट कवर", "ब्लैंकेट", "बेडशीट", "पर्दे", "सोफा कवर"],
    visitEyebrow: "हमारी दुकान आएँ",
    visitA: "आपका राजसी संग्रह",
    visitB: "सीहोर में आपका इंतज़ार कर रहा है।",
    address: "पता",
    addressText: ["310, चरखा लाइन, सराफा बाजार,", "सीहोर, मध्य प्रदेश, भारत"],
    contact: "संपर्क",
    footer: ["हर घर की शान, हर पहनावे में", "राजघराने की पहचान! 👑"],
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogReady, setCatalogReady] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [catalogSaved, setCatalogSaved] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedImageName, setSelectedImageName] = useState("");
  const [showOwnerTools, setShowOwnerTools] = useState(false);
  const [ownerStatus, setOwnerStatus] = useState<"checking" | "signed-in" | "signed-out">("signed-out");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [ownerNotice, setOwnerNotice] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [productForm, setProductForm] = useState<ProductForm>(emptyProductForm);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const t = copy[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("rajgharana-language");
    if (saved === "hi" || saved === "en") {
      queueMicrotask(() => setLanguage(saved));
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then(async (response) => {
        if (!response.ok) throw new Error("Product request failed");
        return response.json() as Promise<Product[]>;
      })
      .then((loadedProducts) => {
        if (active) {
          setProducts(loadedProducts);
          setCatalogError("");
        }
      })
      .catch(() => {
        if (active) setCatalogError(t.catalogLoadError);
      })
      .finally(() => {
        if (active) setCatalogReady(true);
      });

    return () => { active = false; };
  }, [t.catalogLoadError]);

  useEffect(() => {
    if (!showOwnerTools) return;
    let active = true;
    fetch("/api/admin/session")
      .then(async (response) => {
        if (!response.ok) throw new Error("Owner session request failed");
        return response.json() as Promise<{ authenticated: boolean }>;
      })
      .then(({ authenticated }) => {
        if (active) setOwnerStatus(authenticated ? "signed-in" : "signed-out");
      })
      .catch(() => {
        if (active) {
          setOwnerStatus("signed-out");
          setOwnerNotice(t.ownerSessionError);
        }
      });

    return () => { active = false; };
  }, [showOwnerTools, t.ownerSessionError]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("rajgharana-language", language);
  }, [language]);

  const categories = Array.from(new Set(
    products.map((product) => product.category.trim()).filter(Boolean),
  ));
  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  async function handleProductSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const productDetails = {
      name: productForm.name.trim(),
      category: productForm.category.trim(),
      price: Number(productForm.price),
      image: productForm.image.trim(),
      stockQuantity: Number(productForm.stockQuantity),
    };
    setCatalogError("");
    setCatalogSaved(false);
    try {
      const response = await fetch(
        editingProductId ? `/api/products/${editingProductId}` : "/api/products",
        {
          method: editingProductId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productDetails),
        },
      );
      if (!response.ok) throw new Error("Product save request failed");
      const savedProduct = await response.json() as Product;
      setProducts((current) => editingProductId
        ? current.map((product) => product.id === savedProduct.id ? savedProduct : product)
        : [savedProduct, ...current]);
      setProductForm(emptyProductForm);
      setSelectedImageName("");
      setEditingProductId(null);
      setCatalogSaved(true);
    } catch {
      setCatalogError(t.productSaveError);
    }
  }

  async function handleImageUpload(file: File) {
    setCatalogError("");
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("image", file);
      const response = await fetch("/api/products/upload", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Product image upload failed");
      const uploaded = await response.json() as { url: string };
      setProductForm((current) => ({ ...current, image: uploaded.url }));
    } catch {
      setCatalogError(t.productImageError);
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleOwnerLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOwnerNotice("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: ownerPassword }),
      });
      if (response.status === 401) {
        setOwnerNotice(t.invalidPassword);
        return;
      }
      if (!response.ok) throw new Error("Owner login failed");
      setOwnerPassword("");
      setOwnerStatus("signed-in");
    } catch {
      setOwnerNotice(t.ownerSessionError);
    }
  }

  async function handleOwnerLogout() {
    setOwnerNotice("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Owner logout failed");
      setOwnerStatus("signed-out");
    } catch {
      setOwnerNotice(t.ownerSessionError);
    }
  }

  async function handleProductDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setCatalogError("");
    setCatalogSaved(false);
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Product delete request failed");
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setCatalogSaved(true);
    } catch {
      setCatalogError(t.productDeleteError);
    }
  }
  function startEditing(product: Product) {
    setEditingProductId(product.id);
    setSelectedImageName("");
    setProductForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      image: product.image,
      stockQuantity: String(product.stockQuantity),
    });
  }

  function cancelEditing() {
    setEditingProductId(null);
    setSelectedImageName("");
    setProductForm(emptyProductForm);
  }

  return (
    <main lang={language === "hi" ? "hi" : "en"} className={language === "hi" ? "hindi-page" : ""}>
      <div className="announcement">
        <span>{t.announcement}</span>
        <a href="tel:+919343389934">{t.call} +91 93433 89934</a>
      </div>

      <header className="header">
        <a className="brand" href="#" aria-label="Sodani Ka Rajgharana home">
          <img className="brand-logo" src="/pictures/logo.png" alt="Sodani Ka Rajgharana logo" />
          <span>
            <strong style={language === "hi" ? { paddingBottom: 0, lineHeight: 1.2, wordSpacing: 0 } : undefined}>
              {language === "hi" ? "सोडानी का राजघराना" : "Sodani Ka Rajgharana"}
            </strong>
            <small style={language === "hi" ? { marginTop: 0, lineHeight: 1.3, wordSpacing: 0 } : undefined}>
              {language === "hi" ? "सीहोर, मध्य प्रदेश" : "Sehore, Madhya Pradesh"}
            </small>
          </span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#collections">{t.nav[0]}</a>
          <a href="#products">{t.nav[1]}</a>
          <a href="#story">{t.nav[2]}</a>
          <a href="#visit">{t.nav[3]}</a>
        </nav>
        <div className="language-switch" aria-label="Choose language">
          <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          <button type="button" className={language === "hi" ? "active" : ""} onClick={() => setLanguage("hi")} aria-pressed={language === "hi"}>हिं</button>
        </div>
        <a className="header-call" href="tel:+919343389934" aria-label="Call the store">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.58 3.6 1 1 0 01-.24 1z"/></svg>
          <span>{language === "hi" ? "कॉल करें" : "Call Now"}</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> {t.eyebrow}</p>
          <h1>{t.titleA}<br />{t.titleB} <em>{t.titleC}</em></h1>
          <p className="hero-text">
            {t.intro}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#collections">{t.explore}</a>
            <a className="button button-outline" href="https://wa.me/919343389934" target="_blank" rel="noreferrer">{t.whatsapp}</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-frame">
            <img
              src="/pictures/store-poshak.jpeg"
              alt="Traditional bridal poshak displayed at Sodani Ka Rajgharana"
            />
          </div>
          <div className="hero-seal">
            <span style={{ maxWidth: 78, width: "100%", fontSize: 8, lineHeight: 1.35, letterSpacing: 0, wordSpacing: 0, whiteSpace: "normal", textAlign: "center", textTransform: "none" }}>
              {language === "hi" ? "वर्षों की विरासत" : "Years of heritage"}
            </span>
            <strong>70+</strong>
            <small style={{ maxWidth: 78, width: "100%", fontSize: 8, lineHeight: 1.35, letterSpacing: 0, wordSpacing: 0, whiteSpace: "normal", textAlign: "center", textTransform: "none" }}>
              {language === "hi" ? "सीहोर" : "Sehore"}
            </small>
          </div>
        </div>
      </section>

      <section className="categories" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> {t.discover}</p>
            <h2>{t.madeA}<br /><em>{t.madeB}</em></h2>
          </div>
          <p>{t.madeIntro}</p>
        </div>

        <div className="category-grid">
          <a className="category-card category-large" href="#fashion">
            <img src="/pictures/store-fabrics.jpeg" alt="Sarees and fabric collection inside the store" />
            <div className="card-overlay">
              <p>01</p>
              <h3>{t.categories[0]}</h3>
              <span>{t.view} →</span>
            </div>
          </a>
          <a className="category-card" href="#fashion">
            <img src="/pictures/store-poshak.jpeg" alt="Traditional bridal lehenga and poshak display" />
            <div className="card-overlay">
              <p>02</p>
              <h3>{t.categories[1]}</h3>
              <span>{t.view} →</span>
            </div>
          </a>
          <a className="category-card" href="#fashion">
            <img src="/pictures/store-fabrics.jpeg" alt="Rajputi dresses and traditional fabric collection" />
            <div className="card-overlay">
              <p>03</p>
              <h3>{t.categories[2]}</h3>
              <span>{t.view} →</span>
            </div>
          </a>
        </div>

        <div className="category-pills" id="fashion">
          {t.fashion.map((item) => <a href="#visit" key={item}>{item}</a>)}
        </div>
      </section>

      <section className="shop-section" id="products">
        <div className="shop-heading">
          <div>
            <p className="eyebrow"><span /> {t.shopEyebrow}</p>
            <h2>{t.shopTitle}<br /><em>{t.shopTitleEmphasis}</em></h2>
          </div>
          <p>{t.shopIntro}</p>
        </div>

        <div className="shop-toolbar">
          <div className="shop-filters" aria-label={t.productCategory}>
            <button
              type="button"
              className={!activeCategory ? "active" : ""}
              onClick={() => setActiveCategory("")}
            >
              {t.allCategories}
            </button>
            {categories.map((category) => (
              <button
                type="button"
                className={activeCategory === category ? "active" : ""}
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="owner-toggle"
            aria-expanded={showOwnerTools}
            onClick={() => {
              if (!showOwnerTools) {
                setOwnerStatus("checking");
                setOwnerNotice("");
              }
              setShowOwnerTools((shown) => !shown);
            }}
          >
            {showOwnerTools ? t.hideOwnerTools : t.ownerTools}
          </button>
        </div>

        {showOwnerTools && (
          <div className="product-manager">
            <h3>{editingProductId ? t.editProduct : t.addProduct}</h3>
            {ownerStatus === "checking" ? (
              <p className="catalog-note">{t.checkingOwner}</p>
            ) : ownerStatus === "signed-out" ? (
              <form className="owner-login" onSubmit={handleOwnerLogin}>
                <label>
                  {t.adminPassword}
                  <input
                    required
                    type="password"
                    autoComplete="current-password"
                    value={ownerPassword}
                    onChange={(event) => setOwnerPassword(event.target.value)}
                  />
                </label>
                <button className="owner-toggle" type="submit">{t.signIn}</button>
              </form>
            ) : (
              <>
                <div className="owner-session">
                  <p>{t.catalogManagement}</p>
                  <button className="text-button" type="button" onClick={handleOwnerLogout}>{t.signOut}</button>
                </div>
                {catalogReady ? (
                  <form className="product-form" onSubmit={handleProductSubmit}>
                    <label>
                      {t.productName}
                      <input
                        required
                        value={productForm.name}
                        onChange={(event) => setProductForm({ ...productForm, name: event.target.value })}
                      />
                    </label>
                    <label>
                      {t.productCategory}
                      <input
                        list="product-categories"
                        placeholder={t.productCategoryHint}
                        value={productForm.category}
                        onChange={(event) => setProductForm({ ...productForm, category: event.target.value })}
                      />
                      <datalist id="product-categories">
                        {[...new Set([...t.fashion, ...t.home, ...categories])].map((category) => (
                          <option key={category} value={category} />
                        ))}
                      </datalist>
                    </label>
                    <label>
                      {t.productPrice}
                      <input
                        required
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={productForm.price}
                        onChange={(event) => setProductForm({ ...productForm, price: event.target.value })}
                      />
                    </label>
                    <label>
                      {t.productStockQuantity}
                      <input
                        required
                        type="number"
                        min="0"
                        max="2147483647"
                        step="1"
                        value={productForm.stockQuantity}
                        onChange={(event) => setProductForm({ ...productForm, stockQuantity: event.target.value })}
                      />
                    </label>
                    <label>
                      {t.productImage}
                      <input
                        type="url"
                        value={productForm.image}
                        onChange={(event) => setProductForm({ ...productForm, image: event.target.value })}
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
                          <span id="product-image-upload-hint">{t.imageUploadHint}</span>
                        </span>
                        <span className="product-image-browse">{t.browseImages}</span>
                        <input
                          type="file"
                          accept="image/*"
                          aria-label={t.uploadImage}
                          aria-describedby="product-image-upload-hint"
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
                      <button className="owner-toggle" type="submit">{t.saveProduct}</button>
                      {editingProductId && (
                        <button className="text-button" type="button" onClick={cancelEditing}>{t.cancelEdit}</button>
                      )}
                    </div>
                  </form>
                ) : <p className="catalog-note">{t.loadingCatalog}</p>}
              </>
            )}
            <p className="catalog-note" role="status">
              {ownerNotice || catalogError || (catalogSaved ? t.catalogSaved : "")}
            </p>
          </div>
        )}

        {!catalogReady ? (
          <p className="catalog-empty">{t.loadingCatalog}</p>
        ) : visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.image
                    ? <Image src={product.image} alt={product.name} width={600} height={800} unoptimized />
                    : <span>{product.category}</span>}
                </div>
                <div className="product-details">
                  {product.category && <p>{product.category}</p>}
                  <h3>{product.name}</h3>
                  <strong>{new Intl.NumberFormat(language === "hi" ? "hi-IN" : "en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 2,
                  }).format(product.price)}</strong>
                  <p className={product.stockQuantity > 0 ? "stock-status in-stock" : "stock-status out-of-stock"}>
                    {product.stockQuantity > 0
                      ? `${t.stockAvailable}: ${product.stockQuantity}`
                      : t.outOfStock}
                  </p>
                  <a
                    className="product-order"
                    href={`https://wa.me/919343389934?text=${encodeURIComponent(
                      product.category
                        ? `Hello, I would like to order ${product.name} (${product.category}) for ₹${product.price}.`
                        : `Hello, I would like to order ${product.name} for ₹${product.price}.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.orderProduct} <span>↗</span>
                  </a>
                  {showOwnerTools && ownerStatus === "signed-in" && (
                    <div className="product-actions">
                      <button type="button" onClick={() => startEditing(product)}>{t.edit}</button>
                      <button type="button" onClick={() => handleProductDelete(product)}>
                        {t.delete}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : catalogError ? (
          <p className="catalog-empty" role="alert">{catalogError}</p>
        ) : (
          <p className="catalog-empty">
            {activeCategory ? t.noCategoryProducts : t.noProducts}
          </p>
        )}
      </section>

      <section className="story" id="story">
        <div className="story-image">
          <img src="/pictures/store-fabrics.jpeg" alt="Premium furnishing and fabric collection at Sodani Ka Rajgharana" />
          <div className="image-caption">{t.caption}</div>
        </div>
        <div className="story-copy">
          <p className="eyebrow"><span /> {t.storyEyebrow}</p>
          <h2>{t.storyA}<br /><em>{t.storyB}</em></h2>
          <p>
            {language === "en" ? <>Welcome to <strong>Sodani Ka Rajgharana</strong>, Sehore — </> : null}
            {t.story.replace("Welcome to Sodani Ka Rajgharana, Sehore — ", "")}
          </p>
          <div className="feature-row">
            <div><strong>{t.premium}</strong><span>{t.premiumText}</span></div>
            <div><strong>{t.royal}</strong><span>{t.royalText}</span></div>
            <div><strong>{t.affordable}</strong><span>{t.affordableText}</span></div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-heading">
          <p className="eyebrow"><span /> {t.homeEyebrow}</p>
          <h2>{t.homeA}<br /><em>{t.homeB}</em></h2>
        </div>
        <div className="home-list">
          {t.home.map((item, index) => (
            <a href="#visit" key={item}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="visit" id="visit">
        <div className="visit-copy">
          <p className="eyebrow"><span /> {t.visitEyebrow}</p>
          <h2>{t.visitA}<br /><em>{t.visitB}</em></h2>
          <div className="visit-details">
            <div>
              <small>{t.address}</small>
              <p>{t.addressText[0]}<br />{t.addressText[1]}</p>
            </div>
            <div>
              <small>{t.contact}</small>
              <a href="tel:+919343389934">+91 93433 89934</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#">
          <img className="brand-logo" src="/pictures/logo.png" alt="Sodani Ka Rajgharana logo" />
          <span>
            <strong style={language === "hi" ? { paddingBottom: 0, lineHeight: 1.2, wordSpacing: 0 } : undefined}>
              {language === "hi" ? "सोडानी का राजघराना" : "Sodani Ka Rajgharana"}
            </strong>
            <small style={language === "hi" ? { marginTop: 0, lineHeight: 1.3, wordSpacing: 0 } : undefined}>
              {language === "hi" ? "हर घर की शान" : "Har Ghar Ki Shaan"}
            </small>
          </span>
        </a>
        <p>{t.footer[0]}<br />{t.footer[1]}</p>
        <div className="footer-social">
          <a href="https://www.instagram.com/sodani_ka_rajgharana/" target="_blank" rel="noreferrer" aria-label="Visit Sodani Ka Rajgharana on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="instagram-dot" /></svg>
            <span>Instagram</span>
          </a>
          <p className="copyright">© 2026 Sodani Ka Rajgharana</p>
        </div>
      </footer>

      <a className="whatsapp" href="https://wa.me/919343389934" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.1 3A12.8 12.8 0 005.2 22.6L3.3 29l6.6-1.7A12.8 12.8 0 1016.1 3zm7.5 18.1c-.3.9-1.8 1.7-2.5 1.8-.7.1-1.5.2-2.5-.1-.6-.2-1.4-.5-2.4-1-4.2-1.8-6.9-6.1-7.1-6.4-.2-.3-1.7-2.3-1.7-4.3 0-2 .9-3 1.3-3.4.4-.4.8-.5 1.1-.5h.8c.3 0 .6.1.8.7.3.7 1.1 2.7 1.2 2.9.1.2.1.5 0 .7-.1.3-.2.4-.4.7l-.6.7c-.2.2-.4.4-.2.8.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.7.1.9-.1.3-.3 1-1.2 1.3-1.6.3-.4.6-.3 1-.2l2.7 1.3c.4.2.7.3.8.5.1.2.1 1-.2 1.9z"/></svg>
      </a>
    </main>
  );
}
