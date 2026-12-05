"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/catalog";
import type { AuthUser } from "@/lib/auth";
import AccountHeader from "@/app/components/AccountHeader";
import AdminProductManager from "@/app/components/AdminProductManager";
import hindi from "@/messages/hi.json";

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
    productCategory: "Category",
    stockAvailable: "Stock available",
    outOfStock: "Out of stock",
    orderProduct: "Order on WhatsApp",
    loadingCatalog: "Loading products…",
    catalogLoadError: "Products could not be loaded. Please try again later.",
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
    announcement: hindi.storefront.announcement,
    call: hindi.navigation.call,
    nav: [
      hindi.navigation.collections,
      hindi.navigation.shopProducts,
      hindi.navigation.ourStory,
      hindi.navigation.visitStore,
    ],
    eyebrow: hindi.storefront.hero.eyebrow,
    titleA: hindi.storefront.hero.title[0],
    titleB: hindi.storefront.hero.title[1],
    titleC: hindi.storefront.hero.title[2],
    intro: hindi.storefront.hero.description,
    explore: hindi.storefront.hero.exploreCollections,
    whatsapp: hindi.storefront.hero.chatOnWhatsApp,
    discover: hindi.storefront.collections.eyebrow,
    madeA: hindi.storefront.collections.heading[0],
    madeB: hindi.storefront.collections.heading[1],
    madeIntro: hindi.storefront.collections.description,
    categories: hindi.storefront.collections.categories,
    view: hindi.storefront.collections.viewCollection,
    shopEyebrow: hindi.storefront.catalog.eyebrow,
    shopTitle: hindi.storefront.catalog.heading[0],
    shopTitleEmphasis: hindi.storefront.catalog.heading[1],
    shopIntro: hindi.storefront.catalog.description,
    allCategories: hindi.storefront.catalog.allProducts,
    noProducts: hindi.storefront.catalog.noProducts,
    noCategoryProducts: hindi.storefront.catalog.noProductsInCategory,
    productCategory: hindi.storefront.catalog.category,
    stockAvailable: hindi.storefront.catalog.stockAvailable,
    outOfStock: hindi.storefront.catalog.outOfStock,
    orderProduct: hindi.storefront.catalog.orderOnWhatsApp,
    loadingCatalog: hindi.storefront.catalog.loading,
    catalogLoadError: hindi.storefront.catalog.loadError,
    fashion: hindi.storefront.collections.fashionCategories,
    storyEyebrow: hindi.storefront.story.eyebrow,
    storyA: hindi.storefront.story.heading[0],
    storyB: hindi.storefront.story.heading[1],
    story: hindi.storefront.story.description,
    premium: hindi.storefront.story.features[0].title,
    premiumText: hindi.storefront.story.features[0].description,
    royal: hindi.storefront.story.features[1].title,
    royalText: hindi.storefront.story.features[1].description,
    affordable: hindi.storefront.story.features[2].title,
    affordableText: hindi.storefront.story.features[2].description,
    caption: hindi.storefront.story.imageCaption,
    homeEyebrow: hindi.storefront.homeFurnishings.eyebrow,
    homeA: hindi.storefront.homeFurnishings.heading[0],
    homeB: hindi.storefront.homeFurnishings.heading[1],
    home: hindi.storefront.homeFurnishings.categories,
    visitEyebrow: hindi.storefront.visit.eyebrow,
    visitA: hindi.storefront.visit.heading[0],
    visitB: hindi.storefront.visit.heading[1],
    address: hindi.storefront.visit.addressLabel,
    addressText: hindi.storefront.visit.address,
    contact: hindi.storefront.visit.contactLabel,
    footer: hindi.storefront.footer.tagline,
  },
} as const;

function getOrderMessage(product: Product, language: "en" | "hi") {
  const template = language === "hi"
    ? product.category
      ? hindi.storefront.catalog.whatsAppOrderMessageWithCategory
      : hindi.storefront.catalog.whatsAppOrderMessage
    : product.category
      ? `Hello, I would like to order ${product.name} (${product.category}) for ₹${product.price}.`
      : `Hello, I would like to order ${product.name} for ₹${product.price}.`;

  return language === "hi"
    ? template
      .replace("{{productName}}", product.name)
      .replace("{{category}}", product.category)
      .replace("{{price}}", String(product.price))
    : template;
}

export default function Storefront({ user }: { user: AuthUser | null }) {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogReady, setCatalogReady] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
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
    document.documentElement.lang = language;
    window.localStorage.setItem("rajgharana-language", language);
  }, [language]);

  const categories = Array.from(new Set(
    products.map((product) => product.category.trim()).filter(Boolean),
  ));
  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  return (
    <main lang={language === "hi" ? "hi" : "en"} className={language === "hi" ? "hindi-page" : ""}>
      <AccountHeader user={user} language={language} />
      <div className="announcement">
        <span>{t.announcement}</span>
        <a href="tel:+919343389934">{t.call} +91 93433 89934</a>
      </div>

      <header className="header">
        <a
          className="brand"
          href="#"
          aria-label={language === "hi" ? hindi.accessibility.homeLink : "Sodani Ka Rajgharana home"}
        >
          <img
            className="brand-logo"
            src="/pictures/logo.png"
            alt={language === "hi" ? `${hindi.brand.name} लोगो` : "Sodani Ka Rajgharana logo"}
          />
          <span>
            <strong style={language === "hi" ? { paddingBottom: 0, lineHeight: 1.2, wordSpacing: 0 } : undefined}>
              {language === "hi" ? hindi.brand.name : "Sodani Ka Rajgharana"}
            </strong>
            <small style={language === "hi" ? { marginTop: 0, lineHeight: 1.3, wordSpacing: 0 } : undefined}>
              {language === "hi" ? hindi.brand.location : "Sehore, Madhya Pradesh"}
            </small>
          </span>
        </a>
        <nav className="nav" aria-label={language === "hi" ? hindi.accessibility.mainNavigation : "Main navigation"}>
          <a href="#collections">{t.nav[0]}</a>
          <a href="#products">{t.nav[1]}</a>
          <a href="#story">{t.nav[2]}</a>
          <a href="#visit">{t.nav[3]}</a>
        </nav>
        <div
          className="language-switch"
          aria-label={language === "hi" ? hindi.accessibility.chooseLanguage : "Choose language"}
        >
          <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          <button type="button" className={language === "hi" ? "active" : ""} onClick={() => setLanguage("hi")} aria-pressed={language === "hi"}>हिं</button>
        </div>
        <a
          className="header-call"
          href="tel:+919343389934"
          aria-label={language === "hi" ? hindi.accessibility.callStore : "Call the store"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.58 3.6 1 1 0 01-.24 1z"/></svg>
          <span>{language === "hi" ? hindi.navigation.callNow : "Call Now"}</span>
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
              alt={language === "hi"
                ? "सोडानी का राजघराना में प्रदर्शित पारंपरिक दुल्हन की पोशाक"
                : "Traditional bridal poshak displayed at Sodani Ka Rajgharana"}
            />
          </div>
          <div className="hero-seal">
            <span style={{ maxWidth: 78, width: "100%", fontSize: 8, lineHeight: 1.35, letterSpacing: 0, wordSpacing: 0, whiteSpace: "normal", textAlign: "center", textTransform: "none" }}>
              {language === "hi" ? hindi.storefront.hero.heritage : "Years of heritage"}
            </span>
            <strong>70+</strong>
            <small style={{ maxWidth: 78, width: "100%", fontSize: 8, lineHeight: 1.35, letterSpacing: 0, wordSpacing: 0, whiteSpace: "normal", textAlign: "center", textTransform: "none" }}>
              {language === "hi" ? hindi.storefront.hero.location : "Sehore"}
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
            <img
              src="/pictures/store-fabrics.jpeg"
              alt={language === "hi" ? "दुकान में साड़ियों और कपड़ों का संग्रह" : "Sarees and fabric collection inside the store"}
            />
            <div className="card-overlay">
              <p>01</p>
              <h3>{t.categories[0]}</h3>
              <span>{t.view} →</span>
            </div>
          </a>
          <a className="category-card" href="#fashion">
            <img
              src="/pictures/store-poshak.jpeg"
              alt={language === "hi" ? "पारंपरिक दुल्हन का लहंगा और पोशाक" : "Traditional bridal lehenga and poshak display"}
            />
            <div className="card-overlay">
              <p>02</p>
              <h3>{t.categories[1]}</h3>
              <span>{t.view} →</span>
            </div>
          </a>
          <a className="category-card" href="#fashion">
            <img
              src="/pictures/store-fabrics.jpeg"
              alt={language === "hi" ? "राजपूती ड्रेस और पारंपरिक कपड़ों का संग्रह" : "Rajputi dresses and traditional fabric collection"}
            />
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
        </div>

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
                    href={`https://wa.me/919343389934?text=${encodeURIComponent(getOrderMessage(product, language))}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.orderProduct} <span>↗</span>
                  </a>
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

      {user?.role === "ADMIN" && <AdminProductManager language={language} />}

      <section className="story" id="story">
        <div className="story-image">
          <img
            src="/pictures/store-fabrics.jpeg"
            alt={language === "hi"
              ? "सोडानी का राजघराना में प्रीमियम गृह-सज्जा और कपड़ों का संग्रह"
              : "Premium furnishing and fabric collection at Sodani Ka Rajgharana"}
          />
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
              <a href="tel:+919343389934">
                {language === "hi" ? hindi.storefront.visit.phone : "+91 93433 89934"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#">
          <img
            className="brand-logo"
            src="/pictures/logo.png"
            alt={language === "hi" ? `${hindi.brand.name} लोगो` : "Sodani Ka Rajgharana logo"}
          />
          <span>
            <strong style={language === "hi" ? { paddingBottom: 0, lineHeight: 1.2, wordSpacing: 0 } : undefined}>
              {language === "hi" ? hindi.brand.name : "Sodani Ka Rajgharana"}
            </strong>
            <small style={language === "hi" ? { marginTop: 0, lineHeight: 1.3, wordSpacing: 0 } : undefined}>
              {language === "hi" ? hindi.brand.tagline[0] : "Har Ghar Ki Shaan"}
            </small>
          </span>
        </a>
        <p>{t.footer[0]}<br />{t.footer[1]}</p>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/sodani_ka_rajgharana/"
            target="_blank"
            rel="noreferrer"
            aria-label={language === "hi" ? hindi.accessibility.visitInstagram : "Visit Sodani Ka Rajgharana on Instagram"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="instagram-dot" /></svg>
            <span>{language === "hi" ? hindi.storefront.footer.instagram : "Instagram"}</span>
          </a>
          <p className="copyright">
            {language === "hi" ? hindi.storefront.footer.copyright : "© 2026 Sodani Ka Rajgharana"}
          </p>
        </div>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/919343389934"
        target="_blank"
        rel="noreferrer"
        aria-label={language === "hi" ? hindi.accessibility.chatOnWhatsApp : "Chat on WhatsApp"}
      >
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.1 3A12.8 12.8 0 005.2 22.6L3.3 29l6.6-1.7A12.8 12.8 0 1016.1 3zm7.5 18.1c-.3.9-1.8 1.7-2.5 1.8-.7.1-1.5.2-2.5-.1-.6-.2-1.4-.5-2.4-1-4.2-1.8-6.9-6.1-7.1-6.4-.2-.3-1.7-2.3-1.7-4.3 0-2 .9-3 1.3-3.4.4-.4.8-.5 1.1-.5h.8c.3 0 .6.1.8.7.3.7 1.1 2.7 1.2 2.9.1.2.1.5 0 .7-.1.3-.2.4-.4.7l-.6.7c-.2.2-.4.4-.2.8.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.7.1.9-.1.3-.3 1-1.2 1.3-1.6.3-.4.6-.3 1-.2l2.7 1.3c.4.2.7.3.8.5.1.2.1 1-.2 1.9z"/></svg>
      </a>
    </main>
  );
}
