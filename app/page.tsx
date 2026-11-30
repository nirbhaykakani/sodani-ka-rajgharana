"use client";

import { useEffect, useState } from "react";

const copy = {
  en: {
    announcement: "Tradition, elegance & royal style — all under one roof",
    call: "Call",
    nav: ["Collections", "Our Story", "Visit Store"],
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
    nav: ["संग्रह", "हमारी कहानी", "दुकान देखें"],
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
  const t = copy[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("rajgharana-language");
    if (saved === "hi" || saved === "en") {
      queueMicrotask(() => setLanguage(saved));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("rajgharana-language", language);
  }, [language]);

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
          <a href="#story">{t.nav[1]}</a>
          <a href="#visit">{t.nav[2]}</a>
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
