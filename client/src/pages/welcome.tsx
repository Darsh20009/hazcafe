import { useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Coffee,
  KeyRound,
  LogOut,
  MapPin,
  User,
  X as XIcon,
} from "lucide-react";
import { useState } from "react";
import { useCustomer } from "@/contexts/CustomerContext";
import { useTranslation } from "react-i18next";
import CurrentOrderBanner from "@/components/current-order-banner";
import { useRealtimeEvent } from "@/hooks/useRealtimeEngine";
import { CustomerFooter } from "@/components/customer-footer";
import { brand } from "@/lib/brand";

export default function WelcomePage() {
  const [, setLocation] = useLocation();
  const { customer, isAuthenticated, logout } = useCustomer();
  const { t, i18n } = useTranslation();
  const [verificationCode, setVerificationCode] = useState<any>(null);
  const isArabic = i18n.language?.startsWith("ar");

  useRealtimeEvent("points_verification_code", (data: any) => {
    setVerificationCode(data);
    setTimeout(() => setVerificationCode(null), 5 * 60 * 1000);
  });

  const features = [
    { icon: Coffee, title: t("welcome.specialty"), desc: t("welcome.specialty_desc") },
    { icon: Award, title: t("welcome.luxury"), desc: t("welcome.luxury_desc") },
    { icon: MapPin, title: t("welcome.locations"), desc: t("welcome.locations_desc") },
  ];

  const openAccount = () => {
    const stored = localStorage.getItem("qahwa-customer") || localStorage.getItem("currentCustomer");
    setLocation(isAuthenticated || customer || stored ? "/profile" : "/auth");
  };
  const OrderArrow = isArabic ? ChevronLeft : ChevronRight;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-[100dvh] overflow-hidden bg-[#f8f1e8] text-[#39291d]"
      style={{ fontFamily: "'IBM Plex Sans Arabic', 'Tajawal', sans-serif" }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-4 sm:px-7 sm:pt-6 lg:px-12">
        <header className="relative z-20 mb-4 flex min-h-[62px] items-center justify-between gap-3 sm:mb-6">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={brand.logoCustomer}
              alt={isArabic ? brand.nameAr : brand.nameEn}
              className="h-12 w-12 shrink-0 rounded-full border border-[#ead7c4] bg-white object-contain p-1 sm:h-14 sm:w-14"
            />
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold tracking-tight text-[#55321e] sm:text-lg">
                {isArabic ? brand.nameAr : brand.nameEn}
              </p>
              <p className="text-xs tracking-wide text-[#98765e]">
                {isArabic ? "شاي ومخبوزات" : "Tea & bakery"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AnimatePresence>
              {verificationCode && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-xl border border-[#e4b585] bg-[#fffaf3] px-3 py-2 text-[#753f1d] shadow-md"
                >
                  <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs">{isArabic ? "رمز التحقق" : "Verification code"}</span>
                  <strong className="text-lg tracking-widest">{verificationCode.code}</strong>
                  <button
                    type="button"
                    onClick={() => setVerificationCode(null)}
                    aria-label={isArabic ? "إغلاق رمز التحقق" : "Dismiss verification code"}
                    className="btn-icon-safe rounded-lg text-[#8a6246] transition-colors hover:bg-[#f4e5d4] hover:text-[#462a18]"
                  >
                    <XIcon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => logout()}
                aria-label={isArabic ? "تسجيل الخروج" : "Log out"}
                className="btn-icon-safe rounded-full border border-[#e7d8c8] bg-[#fffaf4] text-[#69452d] transition-colors hover:bg-[#f0dfcd]"
              >
                <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={openAccount}
              aria-label={isArabic ? "حسابي" : "My account"}
              data-testid="button-user-profile"
              className="btn-icon-safe rounded-full border border-[#e7d8c8] bg-[#fffaf4] text-[#69452d] transition-colors hover:bg-[#f0dfcd]"
            >
              <User className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="relative z-30 mb-3">
          <CurrentOrderBanner />
        </div>

        <section aria-label={isArabic ? "الصفحة الرئيسية" : "Welcome"} className="overflow-hidden rounded-[26px] border border-[#ebddcf] bg-[#efe0cf] shadow-[0_18px_55px_-35px_rgba(97,59,29,0.4)] sm:rounded-[34px]">
          <img
            src={brand.heroImageUrl}
            alt={isArabic ? "شاي ساخن ومخبوزات طازجة" : "A glass of tea with fresh bakery"}
            className="block aspect-[1.86/1] w-full bg-[#fdeadb] object-contain"
          />
        </section>

        <section className="mx-auto flex max-w-4xl flex-col items-center gap-3 py-5 text-center sm:py-7">
          {isAuthenticated ? (
            <div className="mb-1">
              <p className="text-lg font-bold text-[#4d321f] sm:text-xl">
                {t("welcome.greeting", { name: customer?.name })}
              </p>
              <p className="mt-1 text-sm text-[#8a705b]">{t("welcome.missed_you")}</p>
            </div>
          ) : (
            <p className="mb-1 max-w-xl text-sm leading-7 text-[#80664f] sm:text-base">
              {t("welcome.stories")}
            </p>
          )}
          <div className="flex w-full max-w-[430px] flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => setLocation("/menu")}
              data-testid="button-explore-menu"
              className="group inline-flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-full bg-[#a9511c] px-7 text-base font-bold text-[#fffaf3] shadow-[0_9px_24px_-12px_rgba(131,63,22,0.75)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>{t(isAuthenticated ? "menu.order_now" : "welcome.explore")}</span>
              <OrderArrow className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={openAccount}
              data-testid={isAuthenticated ? "button-my-account" : "button-login"}
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#dec9b5] bg-[#fffaf4] px-7 text-sm font-semibold text-[#64432d] transition-colors hover:bg-[#f4e7d9]"
            >
              {t(isAuthenticated ? "welcome.my_account" : "welcome.login")}
            </button>
          </div>
          <div className="mt-2 flex items-center justify-center gap-5 text-[#9a795e] sm:gap-8">
            {[
              { icon: Coffee, label: isArabic ? "شاي ومخبوزات" : "Tea & bakery" },
              { icon: Award, label: isArabic ? "نقاط ولاء" : "Loyalty points" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs">
                <Icon className="h-3.5 w-3.5 text-[#b56a35]" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl py-8 sm:py-12">
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
            <div>
              <p className="mb-1 text-xs font-bold tracking-[0.16em] text-[#b16b39]">
                {isArabic ? "من القلب" : "A little about us"}
              </p>
              <h2 className="text-2xl font-bold text-[#4f321e] sm:text-3xl">{t("welcome.why")}</h2>
            </div>
            <p className="hidden max-w-xs text-end text-sm leading-6 text-[#947963] sm:block">
              {t("welcome.experience")}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {features.map(({ icon: Icon, title, desc }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.25 }}
                className="flex min-h-[132px] items-start gap-4 rounded-2xl border border-[#eadbcb] bg-[#fffaf4] p-5 sm:flex-col sm:gap-3 sm:p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4e5d4] text-[#a9511c]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-[#573820]">{title}</h3>
                  <p className="text-sm leading-6 text-[#927861]">{desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-[#947963] sm:hidden">{t("welcome.experience")}</p>
        </section>

        <section className="mx-auto max-w-5xl py-2 sm:py-4">
          <div className="overflow-hidden rounded-2xl border border-[#e7d3bf] bg-[#936242] shadow-[0_12px_36px_-24px_rgba(73,44,23,0.55)]">
            <img
              src={brand.bannerImageUrl}
              alt={isArabic ? "من نحن — شغفنا في كل تفصيلة" : "About us — passion in every detail"}
              className="block aspect-[5.8/1] min-h-[78px] w-full object-cover object-center sm:aspect-[8/1]"
            />
          </div>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setLocation("/menu")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d9b99b] px-6 text-sm font-bold text-[#78451f] transition-colors hover:bg-[#f0dfcd]"
            >
              <span>{t("welcome.explore")}</span>
              <OrderArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
      <CustomerFooter />
    </main>
  );
}
