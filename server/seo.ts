import fs from "node:fs";
import path from "node:path";
import type { Request } from "express";

type BusinessSeoDetails = {
  name: string;
  description: string;
  locality: string;
};

function loadBusinessSeoDetails(): BusinessSeoDetails {
  const projectRoot = process.cwd();
  const configPaths = process.env.NODE_ENV === "production"
    ? [
        path.resolve(projectRoot, "dist/public/tenant-seo-config.json"),
        path.resolve(projectRoot, "client/public/tenant-seo-config.json"),
      ]
    : [path.resolve(projectRoot, "client/public/tenant-seo-config.json")];

  for (const configPath of configPaths) {
    try {
      const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
      const name = String(config.name || "").trim();
      const locality = String(config.locality || "الخرمة").trim();
      const description = String(config.description || "").trim();
      if (name && description) return { name, locality, description };
    } catch {
      // Try the next generated public SEO config location.
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Generated tenant SEO metadata is missing from the production build");
  }
  return {
    name: "مقهى حاز",
    locality: "الخرمة",
    description: "شاي ومخبوزات طازجة بجودة عالية في مقهى حاز بالخرمة.",
  };
}

function getSiteOrigin(req: Request): string | null {
  const configuredUrl = process.env.PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    try {
      const parsed = new URL(configuredUrl);
      if (parsed.protocol === "https:" && !parsed.username && !parsed.password) {
        return parsed.origin;
      }
    } catch {
      return null;
    }
    return null;
  }

  const forwardedHost = req.get("x-forwarded-host")?.split(",")[0].trim();
  const host = forwardedHost || req.get("host");
  if (!host || !/^[a-z0-9.-]+(?::\d{1,5})?$/i.test(host)) return null;

  try {
    return new URL(`https://${host}`).origin;
  } catch {
    return null;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMeta(html: string, attribute: string, name: string, value: string): string {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedName}["'])[^>]*>`, "i");
  const tag = `<meta ${attribute}="${escapeHtml(name)}" content="${escapeHtml(value)}">`;
  return html.replace(matcher, tag);
}

function escapeJsonForHtml(value: unknown): string {
  const serialized = JSON.stringify(value);
  if (!serialized) throw new Error("Could not serialize SEO structured data");
  return serialized
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

const PUBLIC_PAGES: Record<string, { title: (business: BusinessSeoDetails) => string; description: (business: BusinessSeoDetails) => string }> = {
  "/": {
    title: business => `${business.name} | شاي ومخبوزات طازجة في ${business.locality}`,
    description: business => business.description,
  },
  "/menu": {
    title: business => `قائمة ${business.name} | شاي ومخبوزات في ${business.locality}`,
    description: business => `تصفح قائمة الشاي والمخبوزات الطازجة من ${business.name} في ${business.locality}.`,
  },
};

function requestPath(req: Request): string {
  try {
    const pathname = new URL(req.originalUrl || "/", "https://request.invalid").pathname;
    return pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  } catch {
    return "/";
  }
}

export function injectSeoMetadata(html: string, req: Request): string {
  const business = loadBusinessSeoDetails();
  const route = requestPath(req);
  const page = PUBLIC_PAGES[route];
  const production = process.env.NODE_ENV === "production";
  const origin = production && page ? getSiteOrigin(req) : null;
  const indexable = Boolean(production && page && origin);
  const title = page ? page.title(business) : business.name;
  const description = page ? page.description(business) : business.description;
  const imageUrl = origin ? `${origin}/tenant-og.jpg` : "/tenant-og.jpg";

  let result = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  result = replaceMeta(result, "name", "title", title);
  result = replaceMeta(result, "name", "description", description);
  result = replaceMeta(result, "name", "robots", indexable ? "index, follow" : "noindex, nofollow");
  result = replaceMeta(result, "property", "og:title", title);
  result = replaceMeta(result, "property", "og:description", description);
  result = replaceMeta(result, "property", "og:site_name", business.name);
  result = replaceMeta(result, "property", "og:image", imageUrl);
  result = replaceMeta(result, "name", "twitter:title", title);
  result = replaceMeta(result, "name", "twitter:description", description);
  result = replaceMeta(result, "name", "twitter:image", imageUrl);

  const dynamicTags: string[] = [];
  if (indexable && origin && page) {
    const canonicalUrl = new URL(route === "/" ? "/" : route, origin).toString();
    dynamicTags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
    dynamicTags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`);
    dynamicTags.push(`<meta name="twitter:url" content="${escapeHtml(canonicalUrl)}">`);

    if (route === "/") {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "CafeOrCoffeeShop",
        name: business.name,
        description: business.description,
        url: canonicalUrl,
        image: imageUrl,
        logo: `${origin}/pwa-192.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: business.locality,
          addressCountry: "SA",
        },
      };
      dynamicTags.push(`<script type="application/ld+json">${escapeJsonForHtml(structuredData)}</script>`);
    }
  }

  return result.replace("<!-- SEO_DYNAMIC_TAGS -->", dynamicTags.join("\n"))
    .replace("<!-- SEO_STRUCTURED_DATA -->", "");
}

export function createRobotsTxt(req: Request): string {
  if (process.env.NODE_ENV !== "production") {
    return "User-agent: *\nDisallow: /\n";
  }

  const origin = getSiteOrigin(req);
  if (!origin) return "User-agent: *\nDisallow: /\n";

  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin",
    "Disallow: /employee",
    "Disallow: /manager",
    "Disallow: /kitchen",
    "Disallow: /pos",
    "Disallow: /cashier",
    "Disallow: /owner",
    "Disallow: /executive",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}

export function createSitemapXml(req: Request): string | null {
  if (process.env.NODE_ENV !== "production") return null;
  const origin = getSiteOrigin(req);
  if (!origin) return null;

  const urls = ["/", "/menu"]
    .map(route => `<url><loc>${new URL(route, origin).toString()}</loc></url>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}
