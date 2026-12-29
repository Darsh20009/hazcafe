import { readFile, writeFile, readdir, mkdir, unlink } from "node:fs/promises";
import { resolve } from "node:path";
import { splashMarkup } from "./splash-screen.mjs";

const root = process.cwd();
const required = ["businessName", "commercialRegNumber", "primaryColor"];
const localConfigPath = resolve(root, ".local/tenant-business-config.json");
function parseBusinessConfig(value) {
  const pending = [String(value || "").replace(/^\uFEFF/, "").trim()];
  const seen = new Set();
  if (!pending[0]) throw new Error("BUSINESS_CONFIG_JSON is required");

  while (pending.length && seen.size < 16) {
    const candidate = pending.shift().trim();
    if (!candidate || seen.has(candidate)) continue;
    seen.add(candidate);

    try {
      const parsed = JSON.parse(candidate);
      if (typeof parsed === "string") {
        pending.push(parsed);
        continue;
      }
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch {}

    const unfenced = candidate
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
    if (unfenced !== candidate) pending.push(unfenced);

    const unquoted = candidate.replace(/^["']([\s\S]*)["']$/, "$1").trim();
    if (unquoted !== candidate) pending.push(unquoted);

    const firstBrace = candidate.indexOf("{");
    const lastBrace = candidate.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      pending.push(candidate.slice(firstBrace, lastBrace + 1));
    }

    const unescaped = candidate.replace(/\\+"/g, '"').replace(/\\\\/g, "\\");
    if (unescaped !== candidate) pending.push(unescaped);
  }
  throw new Error("BUSINESS_CONFIG_JSON must contain a JSON object or a JSON-encoded object string");
}
const isValidBusinessConfig = (candidate) =>
  candidate &&
  typeof candidate === "object" &&
  !Array.isArray(candidate) &&
  required.every((key) => String(candidate[key] || "").trim()) &&
  /^#[0-9a-f]{6}$/i.test(String(candidate.primaryColor));

let config;
try {
  config = parseBusinessConfig(process.env.BUSINESS_CONFIG_JSON);
} catch {}
if (!isValidBusinessConfig(config)) {
  try {
    const savedConfig = JSON.parse(await readFile(localConfigPath, "utf8"));
    if (isValidBusinessConfig(savedConfig)) config = savedConfig;
  } catch {}
  if (!isValidBusinessConfig(config)) {
    throw new Error("BUSINESS_CONFIG_JSON must contain businessName, commercialRegNumber, and a six-digit hex primaryColor");
  }
  console.warn("[tenant] BUSINESS_CONFIG_JSON is invalid; using the saved local tenant configuration. Correct the secret before deployment.");
}
await mkdir(resolve(root, ".local"), { recursive: true });
await writeFile(localConfigPath, JSON.stringify(config), "utf8");
const tier = String(process.env.PROJECT_PLAN_TIER || "").toLowerCase();
if (!["lite", "pro", "infinity"].includes(tier)) throw new Error("PROJECT_PLAN_TIER must be lite, pro, or infinity");
for (const key of ["websiteUrl", "commercialRegUrl", "logoUrl", "heroImageUrl", "bannerImageUrl", "splashImageUrl"]) {
  if (config[key] && !/^\/(?:tenant-(?:logo|hero|banner|splash)\.|uploads\/)/.test(String(config[key]))) {
    let url;
    try { url = new URL(config[key]); } catch { throw new Error(`BUSINESS_CONFIG_JSON.${key} must be an HTTPS URL`); }
    if (url.protocol !== "https:" || url.username || url.password) throw new Error(`BUSINESS_CONFIG_JSON.${key} must be an HTTPS URL`);
  }
}
const brandingAssets = {
  logoUrl: config.logoUrl || "/tenant-logo.webp",
  heroImageUrl: config.heroImageUrl || "/tenant-hero.webp",
  bannerImageUrl: config.bannerImageUrl || "/tenant-banner.webp",
  splashImageUrl: config.splashImageUrl || "/tenant-splash.webp",
};

const safeDisplayName = value => String(value || "").trim().replace(/[<>"'`\\$]/g, character => ({
  "<": "‹", ">": "›", '"': "”", "'": "’", "`": "’", "\\": "＼", "$": "＄",
}[character]));
const configuredBrandNameEn = safeDisplayName(config.businessNameEn);
const configuredBrandNameAr = safeDisplayName(config.businessName);
const brandNameEn = configuredBrandNameEn && !/black\s+rose/i.test(configuredBrandNameEn)
  ? configuredBrandNameEn
  : "Haz Cafe";
const brandNameAr = configuredBrandNameAr && !/بلاك\s+روز|black\s+rose/i.test(configuredBrandNameAr)
  ? configuredBrandNameAr
  : "مقهى حاز";
const taglineEn = safeDisplayName(config.taglineEn || "Authentic flavor, quality in every detail");
const taglineAr = safeDisplayName(config.taglineAr || "نكهة أصيلة .. بجودة عالية");
const descriptionEn = safeDisplayName(config.descriptionEn || "Enjoy the finest tea and fresh pastries");
const businessLocality = safeDisplayName(config.addressLocality || config.city || "الخرمة");
const descriptionAr = safeDisplayName(
  config.descriptionAr || `شاي ومخبوزات طازجة بجودة عالية في ${brandNameAr} في ${businessLocality}.`,
);
await writeFile(
  resolve(root, "client/public/tenant-seo-config.json"),
  JSON.stringify({ name: brandNameAr, description: descriptionAr, locality: businessLocality }, null, 2),
  "utf8",
);

const color = config.primaryColor.toLowerCase();
const hazBrandColors = {
  primary: { h: 19, s: 70, l: 62, hex: "#e3865b" },
  primaryLight: { h: 19, s: 70, l: 68, hex: "#e79875" },
  background: { h: 34, s: 56, l: 95, hex: "#f8f1e6" },
  surface: { h: 36, s: 60, l: 98, hex: "#fdfaf4" },
  accent: { h: 19, s: 70, l: 62, hex: "#e3865b" },
};

const brandPath = resolve(root, "client/src/lib/brand.ts");
let brand = await readFile(brandPath, "utf8");
const values = {
  nameEn: brandNameEn,
  nameAr: brandNameAr,
  shortNameEn: brandNameEn,
  shortNameAr: brandNameAr,
  platformNameEn: brandNameEn,
  platformNameAr: brandNameAr,
  descriptionEn,
  descriptionAr,
  taglineEn,
  taglineAr,
  logoCustomer: brandingAssets.logoUrl,
  logoStaff: brandingAssets.logoUrl,
  heroImageUrl: brandingAssets.heroImageUrl,
  bannerImageUrl: brandingAssets.bannerImageUrl,
  splashImageUrl: brandingAssets.splashImageUrl,
  favicon: brandingAssets.logoUrl,
  appleTouchIcon: brandingAssets.logoUrl,
  logoAssetCustomer: brandingAssets.logoUrl,
  logoAssetStaff: brandingAssets.logoUrl,
  logoEmailUrl: brandingAssets.logoUrl,
  ogImageUrl: brandingAssets.heroImageUrl,
  themeColor: hazBrandColors.primary.hex,
  website: config.websiteUrl || "",
  websiteUrl: config.websiteUrl || "",
  emailNoReply: config.emailNoReply || "",
  emailSupport: config.emailSupport || "",
  commercialRegister: config.commercialRegNumber,
  registrationNumber: config.commercialRegNumber,
  taxNumber: config.taxNumber || "",
  saudiBusinessUrl: config.commercialRegUrl || "",
};
for (const [key, value] of Object.entries(values)) {
  const pattern = new RegExp(`(^\\s*${key}\\s*:\\s*)([\"'\`])(?:\\\\.|(?!\\2).)*?\\2`, "m");
  if (!pattern.test(brand)) continue;
  brand = brand.replace(pattern, (_match, prefix) => `${prefix}${JSON.stringify(String(value))}`);
}

const colorsStart = brand.indexOf("colors: {");
if (colorsStart >= 0) {
  const open = brand.indexOf("{", colorsStart);
  let depth = 0;
  let close = -1;
  for (let i = open; i < brand.length; i++) {
    if (brand[i] === "{") depth++;
    else if (brand[i] === "}" && --depth === 0) { close = i; break; }
  }
  if (close > open) {
    let colors = brand.slice(open, close + 1);
    const replacements = hazBrandColors;
    for (const [name, values] of Object.entries(replacements)) {
      const start = colors.search(new RegExp(`\\b${name}\\s*:\\s*\\{`));
      if (start < 0) continue;
      const objectOpen = colors.indexOf("{", start);
      let objectDepth = 0;
      let objectClose = -1;
      for (let i = objectOpen; i < colors.length; i++) {
        if (colors[i] === "{") objectDepth++;
        else if (colors[i] === "}" && --objectDepth === 0) { objectClose = i; break; }
      }
      if (objectClose < 0) continue;
      let item = colors.slice(start, objectClose + 1);
      for (const [key, value] of Object.entries(values)) {
        const pattern = new RegExp(`(^\\s*${key}\\s*:\\s*)(?:[^,\\n]+)`, "m");
        item = item.replace(pattern, `$1${JSON.stringify(value)}`);
      }
      colors = colors.slice(0, start) + item + colors.slice(objectClose + 1);
    }
    brand = brand.slice(0, open) + colors + brand.slice(close + 1);
  }
}
await writeFile(brandPath, brand);

const featuresPath = resolve(root, "client/src/lib/plan-features.ts");
let plans = await readFile(featuresPath, "utf8");
const featureMinimumTiers = {
  website: "lite", menu: "lite", menuManagement: "lite", tableManagement: "lite",
  reservations: "lite", qrMenu: "lite", mapLocation: "lite", socialLinks: "lite",
  orderManagement: "lite", orderTracking: "lite", deliveryManagement: "lite",
  kitchenDisplay: "lite", posSystem: "lite", invoicePrinting: "lite", printSystem: "lite",
  customBranding: "lite",
  accounting: "pro", accountingModule: "pro", basicReports: "pro", salesReports: "pro",
  customerManagement: "pro", customerApp: "pro", crm: "pro", reviews: "pro",
  appleWallet: "pro", wallet: "pro", integrations: "pro", erpIntegration: "pro",
  pwa: "pro", push: "pro", pushNotifications: "pro", email: "pro",
  paymentGateway: "pro", onlinePayments: "pro", loyalty: "pro", loyaltyProgram: "pro",
  loyaltyPoints: "pro", giftCards: "pro", promotionsManagement: "pro", zatcaCompliance: "pro",
  inventory: "infinity", inventoryManagement: "infinity", rawItems: "infinity",
  recipeManagement: "infinity", supplierManagement: "infinity", warehouseManagement: "infinity",
  advancedReports: "infinity", advancedAnalytics: "infinity", biAnalytics: "infinity",
  attendance: "infinity", payrollManagement: "infinity", employeeManagement: "infinity",
  enterpriseAdministration: "infinity", multiBranch: "infinity", unlimitedBranches: "infinity",
  offlineMode: "infinity", apiAccess: "infinity", dedicatedSupport: "infinity",
  whiteLabel: "infinity",
};
const aliases = {
  accounting: ["accounting", "accountingModule", "basicReports"],
  "customer-management": ["customerManagement", "customerApp", "crm"],
  reviews: ["reviews"], "apple-wallet": ["appleWallet", "wallet"],
  integrations: ["integrations", "erpIntegration"], pwa: ["pwa"],
  push: ["push", "pushNotifications"], "sales-reports": ["salesReports"],
  inventory: ["inventory", "inventoryManagement", "rawItems", "recipeManagement", "supplierManagement", "warehouseManagement"],
  payments: ["paymentGateway", "onlinePayments"],
  loyalty: ["loyalty", "loyaltyProgram", "loyaltyPoints", "giftCards"],
  "advanced-reports": ["advancedReports", "advancedAnalytics", "biAnalytics"],
  attendance: ["attendance", "payrollManagement", "employeeManagement", "enterpriseAdministration"],
};
const extraAliases = new Set((Array.isArray(config.extraFeatures) ? config.extraFeatures : []).flatMap(id => aliases[id] || []));
const minimumTier = (key) => extraAliases.has(key) ? "lite" : featureMinimumTiers[key] || "infinity";
plans = plans.replace(/(key:\s*['\"]([^'\"]+)['\"][\s\S]*?plan:\s*['\"])[^'\"]+(['\"])/g, (_match, prefix, key, suffix) => `${prefix}${minimumTier(key)}${suffix}`);
await writeFile(featuresPath, plans);

// Bind every old template-logo import and receipt's fixed /logo.png to this
// customer's public asset, not an archived placeholder.
async function bindVisualAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) await bindVisualAssets(file);
    else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      let source = await readFile(file, "utf8");
      source = source.replace(/import\s+(\w+)\s+from\s+["']@assets\/[^"']*logo[^"']*["'];?/gi,
        (_match, name) => `const ${name} = ${JSON.stringify(brandingAssets.logoUrl)};`);
      source = source.replace(/import\s+(\w+)\s+from\s+["']@assets\/([^"']+)["'];?/g, (match, name, asset) => {
        const replacements = {
          cardFrame: "/tenant-card.svg",
          stcLogoPath: "/payment-label-stc.svg",
          visaMadaLogoPath: "/payment-label-card.svg",
        };
        const url = name === "bannerImage" || /^banner(?:Image)?1$/.test(name)
          ? brandingAssets.heroImageUrl
          : /^banner(?:Image)?2$/.test(name)
            ? brandingAssets.bannerImageUrl : replacements[name];
        if (!url) throw new Error(`Unsupported archived asset reference: ${asset}`);
        return `const ${name} = ${JSON.stringify(url)};`;
      });
      source = source.replace(/(["'])\/logo\.(?:png|svg|webp)\1/g, JSON.stringify(brandingAssets.logoUrl));
      if (entry.name === "order-receipt.tsx" && !source.includes('src={brand.logoCustomer} alt="" className="h-14 w-14')) {
        source = source.replace('<h1 className="text-2xl font-black leading-tight">', '<img src={brand.logoCustomer} alt="" className="h-14 w-14 object-contain rounded-lg bg-white mb-2" /><h1 className="text-2xl font-black leading-tight">');
      }
      if (entry.name === "menu.tsx") {
        source = source.replace(/import\s+(banner[12])\s+from\s+["'][^"']+["'];?/g,
          (_match, name) => `const ${name} = ${JSON.stringify(name === "banner1" ? brandingAssets.heroImageUrl : brandingAssets.bannerImageUrl)};`);
      }
      await writeFile(file, source);
    }
  }
}
// Create app-owned artwork instead of copying old customer screenshots.
const publicDir = resolve(root, "client/public");
await mkdir(publicDir, { recursive: true });
const secondaryColor = /^#[0-9a-f]{6}$/i.test(config.secondaryColor || "") ? config.secondaryColor : color;
const brandVector = (width, height) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="brand"><stop stop-color="${color}"/><stop offset="1" stop-color="${secondaryColor}"/></linearGradient></defs><rect width="100%" height="100%" rx="24" fill="url(#brand)"/><circle cx="${width * .85}" cy="${height * .15}" r="${height * .6}" fill="white" opacity=".1"/></svg>`;
const paymentLabel = label => `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="44" viewBox="0 0 180 44"><text x="90" y="30" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#334155">${label}</text></svg>`;
for (const [file, svg] of Object.entries({
  "tenant-card.svg": brandVector(900, 570),
  "tenant-hero-brand.svg": brandVector(1600, 900),
  "payment-label-stc.svg": paymentLabel("STC Pay"),
  "payment-label-card.svg": paymentLabel("Visa / mada"),
})) await writeFile(resolve(publicDir, file), svg);
await bindVisualAssets(resolve(root, "client/src"));
if (config.customerWhatsappRegistration === true) {
  await writeFile(resolve(root, "client/src/pages/customer-login.tsx"),
    'export { default } from "@/components/qirox-customer-access";\n');
  await writeFile(resolve(root, "client/src/pages/CustomerAuth.tsx"),
    'export { default } from "@/components/qirox-customer-access";\n');
  const modalPath = resolve(root, "client/src/components/customer-auth-modal.tsx");
  let modal = await readFile(modalPath, "utf8");
  if (!modal.includes("/* QIROX CUSTOMER OTP MODAL */")) {
    const anchor = '  return (\n    <Dialog open={state.open}';
    if (!modal.includes(anchor)) throw new Error("Customer authentication modal is incompatible with OTP customization");
    modal = 'import QiroxCustomerAccess from "@/components/qirox-customer-access";\n' + modal.replace(anchor, `
  /* QIROX CUSTOMER OTP MODAL */
  if (state.open && mode !== "guest") return (
    <Dialog open={state.open} onOpenChange={open => { if (!open) closeAuthModal(); }}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="sr-only"><DialogTitle>تأكيد حساب العميل</DialogTitle></DialogHeader>
        <QiroxCustomerAccess compact initialMode={mode} onAuthenticated={triggerSuccess} />
      </DialogContent>
    </Dialog>
  );
${anchor}`);
    await writeFile(modalPath, modal);
  }
}
const cssPath = resolve(root, "client/src/index.css");
let css = await readFile(cssPath, "utf8");
css = css.replace(/\/\* QIROX CUSTOMER COLORS \*\/[\s\S]*?\/\* END QIROX CUSTOMER COLORS \*\//g, "");
const primary = hazBrandColors.primary;
const primaryLight = hazBrandColors.primaryLight;
const primaryForeground = "20 35% 12%";
css += `\n/* QIROX CUSTOMER COLORS */\n:root { --primary: ${primary.h} ${primary.s}% ${primary.l}%; --primary-light: ${primaryLight.h} ${primaryLight.s}% ${primaryLight.l}%; --primary-foreground: ${primaryForeground}; --accent: ${primary.h} ${primary.s}% ${primary.l}%; --accent-foreground: ${primaryForeground}; --ring: ${primary.h} ${primary.s}% ${primary.l}%; --brand-primary: ${color}; --brand-secondary: ${config.secondaryColor || hazBrandColors.primaryLight.hex}; }\n[class*="text-primary"], [class*="text-accent"], [class*="text-destructive"], [class*="text-success"], [class*="text-warning"] { color: hsl(var(--foreground)) !important; }\n/* END QIROX CUSTOMER COLORS */\n`;
await writeFile(cssPath, css);

const deliveryEntitlements = {
  tier,
  monthlyEmailLimit: tier === "infinity" ? 10000 : tier === "pro" ? 1000 : 0,
  businessMailboxes: tier === "infinity" ? 5 : 0,
  postDeliveryRevisions: tier === "lite" ? 0 : 5,
  postDeliveryFeatures: tier === "infinity" ? 20 : 0,
  prioritySupport: tier === "infinity",
  operationalStatus: "provisioning-required",
  requiresExternalEmailProvider: tier !== "lite",
  requiresManualMailboxProvisioning: tier === "infinity",
  requiresManualSupportProvisioning: tier === "infinity",
};
await writeFile(resolve(root, "client/public", "delivery-entitlements.json"), JSON.stringify(deliveryEntitlements, null, 2));

const htmlPath = resolve(root, "client/index.html");
let html = await readFile(htmlPath, "utf8");
html = html.replace(/<!-- qirox-splash:start -->[\s\S]*?<!-- qirox-splash:end -->/g, "");
html = html.replace(/<style>\s*\.qirox-app-splash\b[\s\S]*?<\/script>/g, "");
html = html.replace(
  /<body(?:\s[^>]*)?>/i,
  match => `${match}\n<!-- qirox-splash:start -->${splashMarkup({ ...config, ...brandingAssets })}<!-- qirox-splash:end -->`,
);
const escapeHtmlAttribute = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/"/g, "&quot;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");
const pageTitle = `${brandNameAr} | شاي ومخبوزات طازجة في ${businessLocality}`;
function setMetaTag(attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedKey}["'])[^>]*>`, "i");
  const tag = `<meta ${attribute}="${escapeHtmlAttribute(key)}" content="${escapeHtmlAttribute(value)}">`;
  if (matcher.test(html)) html = html.replace(matcher, tag);
  else html = html.replace(/<\/head>/i, `${tag}\n</head>`);
}
html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttribute(pageTitle)}</title>`);
setMetaTag("name", "title", pageTitle);
setMetaTag("name", "description", descriptionAr);
setMetaTag("name", "author", brandNameAr);
setMetaTag("name", "application-name", brandNameAr);
setMetaTag("name", "apple-mobile-web-app-title", brandNameAr);
setMetaTag("name", "theme-color", hazBrandColors.primary.hex);
setMetaTag("property", "og:title", pageTitle);
setMetaTag("property", "og:description", descriptionAr);
setMetaTag("property", "og:site_name", brandNameAr);
setMetaTag("property", "og:image", "/tenant-og.jpg");
setMetaTag("name", "twitter:title", pageTitle);
setMetaTag("name", "twitter:description", descriptionAr);
setMetaTag("name", "twitter:image", "/tenant-og.jpg");
await writeFile(htmlPath, html);
const mainPath = resolve(root, "client/src/main.tsx");
let main = await readFile(mainPath, "utf8");
main = main.replace(/\/\/ qirox-splash-ready:start[\s\S]*?\/\/ qirox-splash-ready:end/g, "");
main += '\n// qirox-splash-ready:start\nrequestAnimationFrame(() => requestAnimationFrame(() => document.dispatchEvent(new Event("qirox:app-ready"))));\n// qirox-splash-ready:end\n';
await writeFile(mainPath, main);

const logoUrl = brandingAssets.logoUrl;
const emailLogoSource = /^https:\/\//i.test(String(brandingAssets.logoUrl))
  ? brandingAssets.logoUrl
  : "cid:tenant-logo@brand";
const textExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".html", ".css", ".json", ".md", ".xml", ".svg", ".txt", ".yml", ".yaml"]);
function rebrandText(source) {
  const protectedBrandEn = "\u0000QIROX_CUSTOMER_BRAND_EN\u0000";
  const protectedBrandAr = "\u0000QIROX_CUSTOMER_BRAND_AR\u0000";
  return source
    .replaceAll(brandNameEn, protectedBrandEn)
    .replaceAll(brandNameAr, protectedBrandAr)
    .replace(/https:\/\/raw\.githubusercontent\.com\/cluny\.cafe\/logo\.png/gi, emailLogoSource)
    .replace(/\bJoin the Black Rose World\b/gi, `Join ${brandNameEn}`)
    .replace(/انضم لعالم بلاك\s+روز/g, `انضم إلى ${brandNameAr}`)
    .replace(/\bBLACK\s+ROSE\s+SYSTEMS\b/gi, brandNameEn)
    .replace(/\bBLACK\s+ROSE\s+CAFE\b/gi, brandNameEn)
    .replace(/\bBLACK\s+ROSE\s+POINTS(?:\s+DISCOUNT)?\b/gi, `${brandNameEn} points`)
    .replace(/\bBLACK\s+ROSE\s+CARD\b/gi, `${brandNameEn} Rewards Card`)
    .replace(/\bBLACK\s+ROSE\b/gi, brandNameEn)
    .replace(/خصم نقاط بلاك\s+روز/g, `خصم نقاط ${brandNameAr}`)
    .replace(/نقاط بلاك\s+روز/g, `نقاط ${brandNameAr}`)
    .replace(/بطاقة بلاك\s+روز/g, `بطاقة ${brandNameAr}`)
    .replace(/بلاك\s+روز\s+كافيه/g, brandNameAr)
    .replace(/بلاك\s+روز/g, brandNameAr)
    .replace(/\bCLUNY\s+(?:CAFE|SYSTEMS)\b/gi, brandNameEn)
    .replace(/\bCLUNY\b/gi, brandNameEn)
    .replace(/\bCluny\s+(?:Cafe|Systems)\b/g, brandNameEn)
    .replace(/\bCluny\b/g, brandNameEn)
    .replace(/كلوني(?:\s+كافيه)?/g, brandNameAr)
    .replace(/\bRestaurant\b/g, brandNameEn)
    .replace(/(["'])\/cluny-logo\.png\1/gi, (_match, quote) => `${quote}${logoUrl}${quote}`)
    .replace(/attached_assets\/cluny-logo-(?:customer|staff)\.png/gi, "client/public/logo.png")
    .replaceAll(protectedBrandEn, brandNameEn)
    .replaceAll(protectedBrandAr, brandNameAr);
}
async function rebrandDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw new Error("Generated project contains an unexpected symbolic link");
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", "dist", ".git"].includes(entry.name)) continue;
      await rebrandDirectory(file);
    } else if (entry.isFile() && textExtensions.has(entry.name.slice(entry.name.lastIndexOf(".")))) {
      const source = await readFile(file, "utf8");
      const updated = rebrandText(source);
      if (updated !== source) await writeFile(file, updated);
    }
  }
}
for (const directory of ["client/src", "client/public", "server", "public", "docs"]) {
  const fullPath = resolve(root, directory);
  if (await readdir(fullPath).catch(() => null)) await rebrandDirectory(fullPath);
}
const templatePlaceholderLogos = resolve(root, "client/src/assets/template-placeholders");
for (const file of ["cluny-logo-customer.png", "cluny-logo-staff.png", "cluny-logo.png"]) {
  try {
    await unlink(resolve(templatePlaceholderLogos, file));
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}
for (const file of ["client/index.html", "package.json"]) {
  const fullPath = resolve(root, file);
  const source = await readFile(fullPath, "utf8");
  await writeFile(fullPath, rebrandText(source));
}

const packageSlug = brandNameEn.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "tenant";
const packageName = `restaurant-${packageSlug}`;
const packagePath = resolve(root, "package.json");
const packageJson = JSON.parse(await readFile(packagePath, "utf8"));
packageJson.name = packageName;
packageJson.description = `${brandNameEn} restaurant management system`;
await writeFile(packagePath, JSON.stringify(packageJson, null, 2));
const packageLockPath = resolve(root, "package-lock.json");
try {
  const packageLock = JSON.parse(await readFile(packageLockPath, "utf8"));
  packageLock.name = packageName;
  if (packageLock.packages?.[""]) packageLock.packages[""].name = packageName;
  await writeFile(packageLockPath, JSON.stringify(packageLock));
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
