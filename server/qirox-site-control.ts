import type { Request, Response, NextFunction } from "express";

type SiteStatus = { suspended: boolean; message?: string | null; contactUrl?: string };
let cached: { value: SiteStatus; expiresAt: number } | null = null;
const CACHE_MS = 30_000;

async function readStatus(): Promise<SiteStatus> {
  if (cached && cached.expiresAt > Date.now()) return cached.value;
  const platform = String(process.env.QIROX_PLATFORM_URL || "").replace(/\\/+$/, "");
  const projectId = String(process.env.QIROX_PROJECT_ID || "");
  if (!platform || !projectId) return { suspended: false };
  try {
    const response = await fetch(`${platform}/api/public/projects/${encodeURIComponent(projectId)}/site-status`, {
      signal: AbortSignal.timeout(2500),
      headers: { accept: "application/json" },
    });
    if (!response.ok) throw new Error("QIROX site status unavailable");
    const value = await response.json() as SiteStatus;
    cached = { value, expiresAt: Date.now() + CACHE_MS };
    return value;
  } catch {
    // Fail open on platform connectivity loss to avoid taking customer sites
    // offline because the control plane is temporarily unreachable.
    return cached?.value || { suspended: false };
  }
}

export async function qiroxSiteControl(req: Request, res: Response, next: NextFunction) {
  if (!req.path.startsWith("/api/") || req.path === "/api/health") return next();
  const status = await readStatus();
  if (!status.suspended) return next();
  res.status(503).json({
    error: "SITE_SUBSCRIPTION_SUSPENDED",
    message: status.message || "الموقع متوقف مؤقتًا. تواصل مع QIROX لمزيد من المعلومات.",
    contactUrl: status.contactUrl || "https://qiroxstudio.online/contact",
  });
}
