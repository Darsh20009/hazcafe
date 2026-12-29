import { useTranslation } from "react-i18next";
import { brand } from "@/lib/brand";
import { useQuery } from "@tanstack/react-query";
import { SiInstagram, SiX, SiFacebook, SiSnapchat, SiTiktok, SiWhatsapp } from "react-icons/si";

export function CustomerFooter() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  const { data: businessConfig } = useQuery<any>({
    queryKey: ["/api/business-config"],
  });

  const socialIcons: Record<string, any> = {
    instagram: SiInstagram,
    twitter: SiX,
    facebook: SiFacebook,
    snapchat: SiSnapchat,
    tiktok: SiTiktok,
    whatsapp: SiWhatsapp,
  };

  return (
    <footer className="bg-[#f1e7dc] pt-12 pb-28 border-t border-[#e1d0bd] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#a9511c]/25 to-transparent" />
      
      <div className="container px-4 flex flex-col items-center gap-10">
        {/* Social Section */}
        <div className="flex flex-col items-center gap-4 w-full">
          <h4 className="text-sm font-bold text-[#805538] uppercase tracking-widest">{t("footer.connect_with_us")}</h4>
          {businessConfig?.socialLinks && (
            <div className="flex items-center gap-6 flex-wrap justify-center">
              {Object.entries(businessConfig.socialLinks).map(([platform, url]) => {
                if (!url) return null;
                const Icon = socialIcons[platform];
                if (!Icon) return null;
                return (
                  <a
                    key={platform}
                    href={url as string}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative"
                    aria-label={platform}
                  >
                    <div className="absolute -inset-2 bg-[#a9511c]/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                    <Icon className="w-6 h-6 text-[#8a5734] group-hover:text-[#a9511c] transition-colors duration-300 relative" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Logo & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl border-y border-[#a9511c]/10 py-10 my-4">
          <div className="flex flex-col items-center gap-4">
            <div className="p-2 bg-white rounded-2xl shadow-sm border border-primary/10 w-16 h-16 flex items-center justify-center">
              <img
                src={brand.logoCustomer}
                alt={isArabic ? brand.nameAr : brand.nameEn}
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            {brand.commercialRegister && (
              brand.saudiBusinessUrl ? (
                <a
                  href={brand.saudiBusinessUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors font-ibm-arabic"
                  data-testid="link-cr-saudi-business"
                >
                  {t("legal.cr")}: {brand.commercialRegister}
                </a>
              ) : (
                <p className="text-xs text-muted-foreground font-ibm-arabic">
                  {t("legal.cr")}: {brand.commercialRegister}
                </p>
              )
            )}
          </div>

          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <div className="text-xl font-bold text-[#4f321e] tracking-tighter">
              {isArabic ? brand.nameAr : brand.nameEn}
            </div>
            {(isArabic ? brand.taglineAr : brand.taglineEn) && (
              <div className="text-xs text-[#80664f] font-ibm-arabic max-w-[200px]">
                {isArabic ? brand.taglineAr : brand.taglineEn}
              </div>
            )}
          </div>

          {brand.taxNumber && (
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="px-4 py-1.5 bg-primary/5 rounded-full border border-primary/10">
                <div className="text-xs font-bold text-primary font-ibm-arabic">
                  {t("legal.vat")}: {brand.taxNumber}
                </div>
              </div>
              <div className="text-[10px] text-muted-foreground/60 text-center font-ibm-arabic leading-relaxed">
                {isArabic ? "جميع الأسعار تشمل ضريبة القيمة المضافة" : "Prices include VAT"}
              </div>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-2">
            <div className="text-[11px] font-medium text-[#80664f]/60 text-center uppercase tracking-[0.2em]">
            {brand.copyrightEn.toUpperCase()}
          </div>
            <div className="h-1 w-8 bg-[#a9511c]/25 rounded-full" />
          <a
            href="/employee/gateway"
            className="text-[10px] text-[#80664f]/65 hover:text-[#4f321e] transition-colors duration-300 mt-1 font-ibm-arabic"
            data-testid="link-employee-login"
          >
            دخول الموظفين
          </a>
        </div>
      </div>
    </footer>
  );
}
