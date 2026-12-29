// ═══════════════════════════════════════════════════════════════════════════
//  ██████╗ ██╗      █████╗  ██████╗██╗  ██╗    ██████╗  ██████╗ ███████╗███████╗
//  ██╔══██╗██║     ██╔══██╗██╔════╝██║ ██╔╝    ██╔══██╗██╔═══██╗██╔════╝██╔════╝
//  ██████╔╝██║     ███████║██║     █████╔╝     ██████╔╝██║   ██║███████╗█████╗
//  ██╔══██╗██║     ██╔══██║██║     ██╔═██╗     ██╔══██╗██║   ██║╚════██║██╔══╝
//  ██████╔╝███████╗██║  ██║╚██████╗██║  ██╗    ██║  ██║╚██████╔╝███████║███████╗
//  ╚═════╝ ╚══════╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚══════╝
//
//  ┌─────────────────────────────────────────────────────────────────────────────────────────────┐
//  │                        MASTER BRAND CONFIGURATION — SINGLE SOURCE OF TRUTH                  │
//  │                                                                                             │
  //  │  This file controls shared branding details across the Haz Cafe system:                    │
//  │  • System name (Arabic + English)                                                           │
//  │  • Logo paths (customer app, staff app, admin panel)                                        │
//  │  • Primary & accent colors (HSL format for Tailwind + CSS variables)                        │
//  │  • App metadata (title, description, keywords, Open Graph)                                  │
//  │  • PWA manifest settings (theme color, background color, display name)                      │
//  │  • Contact / social info (email, phone, website, social handles)                            │
//  │  • Loyalty / points program name                                                            │
//  │  • Email template branding                                                                  │
//  │                                                                                             │
//  │  HOW TO REBRAND:                                                                            │
//  │  1. Change the values below                                                                 │
//  │  2. Run: npm run dev — the entire system reflects the new brand instantly                   │
//  └─────────────────────────────────────────────────────────────────────────────────────────────┘
// ═══════════════════════════════════════════════════════════════════════════

export const brand = {

  // ───────────────────────────────────────────────────────────────────────
  //  SYSTEM IDENTITY
  // ───────────────────────────────────────────────────────────────────────

  /** Full system name in English — shown in headers, titles, receipts, emails */
  nameEn: "مقهى حاز",

  /** Full system name in Arabic — shown in Arabic UI, receipts, notifications */
  nameAr: "مقهى حاز",

  /** Short display name used in tight spaces (PWA label, browser tab) */
  shortNameEn: "مقهى حاز",

  /** Short display name in Arabic */
  shortNameAr: "مقهى حاز",

  /** Internal system/platform brand — shown in the admin/staff panel header */
  platformNameEn: "مقهى حاز",

  /** Internal platform name in Arabic */
  platformNameAr: "مقهى حاز",

  /** Tagline shown under the logo in customer-facing screens */
  taglineEn: "Authentic flavor, quality in every detail",

  /** Tagline in Arabic */
  taglineAr: "نكهة أصيلة .. بجودة عالية",

  /** One-line marketing description (used in meta tags, manifests) */
  descriptionEn: "Enjoy the finest tea and fresh pastries",

  /** Arabic marketing description */
  descriptionAr: "شاي ومخبوزات طازجة بجودة عالية في مقهى حاز في الخرمة.",

  /** Keywords for SEO meta tag */
  keywords: "restaurant, cafe, menu",


  // ───────────────────────────────────────────────────────────────────────
  //  LOGO & VISUAL ASSETS
  //  Paths are relative to /public in the web app
  //  Use @assets/... for imported assets in components
  // ───────────────────────────────────────────────────────────────────────

  /** Main customer-facing logo (used in customer app, receipts, loyalty card, QR cards) */
  logoCustomer: "/tenant-logo.webp",

  /** Staff/employee portal logo (used in sidebars, login screens, employee app) */
  logoStaff: "/tenant-logo.webp",

  /** Customer storefront hero image */
  heroImageUrl: "/tenant-hero.webp",

  /** Secondary customer storefront banner */
  bannerImageUrl: "/tenant-banner.webp",

  /** Startup splash artwork */
  splashImageUrl: "/tenant-splash.webp",

  /** Favicon (browser tab icon) */
  favicon: "/tenant-logo.webp",

  /** Apple touch icon (iOS home screen) */
  appleTouchIcon: "/tenant-logo.webp",

  /** Logo URL for imported asset (Vite @assets path) — used in TSX files with import */
  logoAssetCustomer: "/tenant-logo.webp",

  /** Staff logo asset path */
  logoAssetStaff: "/tenant-logo.webp",

  /** Logo URL for email templates (must be absolute/public URL) */
  logoEmailUrl: "/tenant-logo.webp",

  /** Open Graph / social share image */
  ogImageUrl: "/tenant-hero.webp",


  // ───────────────────────────────────────────────────────────────────────
  //  COLORS — HSL format (H S% L%) for Tailwind CSS variable injection
  //  Haz Cafe — warm cream surfaces and legible logo-rust actions
  // ───────────────────────────────────────────────────────────────────────

  colors: {
    /** Brand rust — tuned for strong contrast with near-black foregrounds */
    primary: {
      h: 19,
      s: 70,
      l: 62,
      hex: "#e3865b",
    },

    /** Lighter rust variant for hover states, still paired with dark labels */
    primaryLight: {
      h: 19,
      s: 70,
      l: 68,
      hex: "#e79875",
    },

    /** Warm cream app background */
    background: {
      h: 34,
      s: 56,
      l: 95,
      hex: "#f8f1e6",
    },

    /** Light pastry-cream card and surface color */
    surface: {
      h: 36,
      s: 60,
      l: 98,
      hex: "#fdfaf4",
    },

    /** Rust accent — use as a surface/accent with a near-black foreground */
    accent: {
      h: 19,
      s: 70,
      l: 62,
      hex: "#e3865b",
    },
  },


  // ───────────────────────────────────────────────────────────────────────
  //  PWA / MANIFEST SETTINGS
  // ───────────────────────────────────────────────────────────────────────

  /** Theme color used by browser chrome */
  themeColor: "#e3865b",

  /** Background color shown while PWA is loading */
  pwaBackgroundColor: "#f8f1e6",

  /** App display mode */
  pwaDisplay: "standalone" as const,


  // ───────────────────────────────────────────────────────────────────────
  //  CONTACT & SOCIAL
  // ───────────────────────────────────────────────────────────────────────

  website: "",
  websiteUrl: "",

  emailNoReply: "",
  emailSupport: "",

  social: {
    instagram: "",
    twitter: "",
    snapchat: "",
    tiktok: "",
  },

  // ───────────────────────────────────────────────────────────────────────
  //  BUSINESS INFO
  // ───────────────────────────────────────────────────────────────────────

  commercialRegister: "4030516486",
  taxNumber: "",
  registrationNumber: "4030516486",
  saudiBusinessUrl: "",


  // ───────────────────────────────────────────────────────────────────────
  //  LOYALTY / POINTS PROGRAM
  // ───────────────────────────────────────────────────────────────────────

  pointsBrandEn: "Points",
  pointsBrandAr: "نقاط",

  cardBrandEn: "Rewards",
  cardBrandAr: "مكافآت",

  loyaltyTaglineEn: "",
  loyaltyTaglineAr: "",


  // ───────────────────────────────────────────────────────────────────────
  //  AI ASSISTANT IDENTITY
  // ───────────────────────────────────────────────────────────────────────

  aiAssistantNameEn: "Assistant",
  aiAssistantNameAr: "مساعد",


  // ───────────────────────────────────────────────────────────────────────
  //  COPYRIGHT
  // ───────────────────────────────────────────────────────────────────────

  copyrightEn: "",
  copyrightAr: "",

} as const;


// ═══════════════════════════════════════════════════════════════════════════
//  HELPER UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/** Returns a color as a CSS HSL string, e.g. "345 70% 42%" */
export function hsl(color: { h: number; s: number; l: number }): string {
  return `${color.h} ${color.s}% ${color.l}%`;
}

/** Returns full hsl() call, e.g. "hsl(345, 70%, 42%)" */
export function hslFull(color: { h: number; s: number; l: number }): string {
  return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
}

/**
 * Applies brand colors to CSS custom properties at runtime.
 * Call this once in your app entry point (main.tsx or App.tsx).
 */
export function applyBrandColors(): void {
  const root = document.documentElement;
  const { colors } = brand;

  root.style.setProperty("--primary", hsl(colors.primary));
  root.style.setProperty("--primary-light", hsl(colors.primaryLight));
  root.style.setProperty("--ring", hsl(colors.primary));
  root.style.setProperty("--accent", hsl(colors.accent));
  root.style.setProperty("--accent-foreground", "20 35% 12%");

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", brand.themeColor);
  }
}

/**
 * Updates the browser tab title with the brand name.
 */
export function setPageTitle(pageTitle?: string): void {
  document.title = pageTitle
    ? `${pageTitle} | ${brand.nameEn}`
    : `${brand.nameEn} | ${brand.taglineEn}`;
}

/** Returns the full display name based on language preference */
export function getBrandName(lang: "ar" | "en" = "ar"): string {
  return lang === "ar" ? brand.nameAr : brand.nameEn;
}

/** Returns the platform name (used in staff/admin portals) */
export function getPlatformName(lang: "ar" | "en" = "ar"): string {
  return lang === "ar" ? brand.platformNameAr : brand.platformNameEn;
}

/** Returns the tagline */
export function getTagline(lang: "ar" | "en" = "ar"): string {
  return lang === "ar" ? brand.taglineAr : brand.taglineEn;
}

/** Returns copyright text */
export function getCopyright(lang: "ar" | "en" = "ar"): string {
  return lang === "ar" ? brand.copyrightAr : brand.copyrightEn;
}

export default brand;
