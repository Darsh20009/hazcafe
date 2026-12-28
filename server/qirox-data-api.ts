import { requireApiKey } from "./ecosystem";

export function registerQiroxDataApi(app: any) {
  app.get("/api/v1/invoices", requireApiKey("invoices:read"), async (req: any, res: any) => {
    try {
      const { TaxInvoiceModel, BranchModel } = await import("@shared/schema");
      const tenantId = String(req.tenantId || "");
      if (!tenantId) return res.status(403).json({ error: "API key has no tenant scope" });
      const branches = await BranchModel.find({ tenantId }).select("id").lean();
      const branchIds = branches.map((branch: any) => String(branch.id));
      if (!branchIds.length) return res.json({ data: [], count: 0, page: 1, limit: 50 });
      const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
      const page = Math.max(Number(req.query.page) || 1, 1);
      const filter: any = { branchId: { $in: branchIds } };
      if (req.query.status) filter.zatcaStatus = String(req.query.status);
      if (req.query.from || req.query.to) {
        filter.invoiceDate = {};
        if (req.query.from && !Number.isNaN(Date.parse(String(req.query.from)))) filter.invoiceDate.$gte = new Date(String(req.query.from));
        if (req.query.to && !Number.isNaN(Date.parse(String(req.query.to)))) filter.invoiceDate.$lte = new Date(String(req.query.to));
      }
      const [data, count] = await Promise.all([
        TaxInvoiceModel.find(filter).select("-xmlContent -zatcaResponse -qrCode -invoiceHash -previousInvoiceHash")
          .sort({ invoiceDate: -1 }).skip((page - 1) * limit).limit(limit).lean(),
        TaxInvoiceModel.countDocuments(filter),
      ]);
      res.json({ data, count, page, limit });
    } catch {
      res.status(500).json({ error: "Unable to read invoices" });
    }
  });

  app.get("/api/v1/subscription", requireApiKey("subscription:read"), async (req: any, res: any) => {
    try {
      const { BusinessConfigModel } = await import("@shared/schema");
      const tenantId = String(req.tenantId || "");
      if (!tenantId) return res.status(403).json({ error: "API key has no tenant scope" });
      const config: any = await BusinessConfigModel.findOne({ tenantId }).select("subscriptionPlan").lean();
      res.json({ data: { planTier: process.env.PROJECT_PLAN_TIER || null, subscriptionPlan: config?.subscriptionPlan || null } });
    } catch {
      res.status(500).json({ error: "Unable to read subscription plan" });
    }
  });
}
