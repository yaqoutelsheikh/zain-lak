"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Wrench, CalendarCheck, Building2, ArrowRight, Star, Shield, Zap, Globe, ShoppingCart } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const categories = [
  { icon: ShoppingBag, en: "Products",    ar: "المنتجات",  descEn: "Physical & digital goods",    descAr: "منتجات فيزيائية ورقمية",     href: "/categories/products" },
  { icon: Wrench,      en: "Services",    ar: "الخدمات",   descEn: "Online & offline services",   descAr: "خدمات أونلاين وأوفلاين",      href: "/categories/services" },
  { icon: CalendarCheck, en: "Bookings", ar: "الحجوزات",  descEn: "Tours, tickets & hotels",     descAr: "جولات وتذاكر وفنادق",         href: "/categories/bookings" },
  { icon: Building2,   en: "Real Estate", ar: "العقارات",  descEn: "Listings & inquiries",        descAr: "إدراجات واستفسارات",          href: "/categories/real-estate" },
];

const features = [
  { icon: Zap,    en: "Fast & Reliable",    ar: "سريع وموثوق",            descEn: "Built on modern infrastructure for maximum performance.", descAr: "مبني على بنية تحتية حديثة لأقصى أداء." },
  { icon: Shield, en: "Secure by Default",  ar: "آمن افتراضياً",           descEn: "Enterprise-grade security protecting your data.",         descAr: "أمان على مستوى المؤسسات لحماية بياناتك." },
  { icon: Globe,  en: "Multi-language",     ar: "متعدد اللغات",            descEn: "Arabic and English support out of the box.",              descAr: "دعم العربية والإنجليزية بشكل افتراضي." },
  { icon: Star,   en: "All-in-One",         ar: "كل شيء في مكان واحد",    descEn: "Manage products, services, and bookings together.",       descAr: "أدر المنتجات والخدمات والحجوزات معاً." },
];

const featured = [
  { en: "Premium Headphones",  ar: "سماعات بريميوم",         price: "SAR 299",      catEn: "Products",    catAr: "منتجات",  rating: 4.8 },
  { en: "Web Design Service",  ar: "خدمة تصميم مواقع",       price: "SAR 500",      catEn: "Services",    catAr: "خدمات",   rating: 4.9 },
  { en: "Desert Safari Tour",  ar: "جولة سفاري صحراوية",     price: "SAR 199",      catEn: "Bookings",    catAr: "حجوزات",  rating: 4.7 },
  { en: "Studio Apartment",    ar: "شقة استوديو",             price: "SAR 1,200/mo", catEn: "Real Estate", catAr: "عقارات",  rating: 4.6 },
];

export default function HomePage() {
  const { isAr, t } = useLang();

  return (
      <div className="flex flex-col">

        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-24 md:py-32">
          <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium text-primary mb-6">
            {t("All-in-One Business Platform", "منصة أعمال شاملة")}
          </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              {t("Everything your business needs,", "كل ما يحتاجه عملك،")}{" "}
              <span className="text-primary">{t("in one place", "في مكان واحد")}</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              {t(
                  "Sell products, offer services, manage bookings, and list real estate — all from a single powerful platform.",
                  "بع المنتجات، وقدم الخدمات، وأدر الحجوزات، وأدرج العقارات — كل ذلك من منصة واحدة."
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild>
                <Link href="/auth/register">
                  {t("Get Started", "ابدأ الآن")} <ArrowRight className={`h-4 w-4 ${isAr ? "mr-2 rotate-180" : "ml-2"}`} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/categories">{t("Browse Categories", "تصفح الأقسام")}</Link>
              </Button>
            </div>
          </div>
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </section>

        {/* ── Categories ── */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">{t("Browse by Category", "تصفح حسب القسم")}</h2>
              <p className="text-muted-foreground">{t("Find exactly what you're looking for", "ابحث عما تريده بالضبط")}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                    <Link key={cat.href} href={cat.href}
                          className="group flex flex-col items-center gap-3 rounded-2xl border bg-background p-6 text-center hover:border-primary/50 hover:shadow-sm transition-all">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{isAr ? cat.ar : cat.en}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{isAr ? cat.descAr : cat.descEn}</p>
                      </div>
                    </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Featured ── */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">{t("Featured Listings", "أبرز الإدراجات")}</h2>
                <p className="text-muted-foreground">{t("Hand-picked for you", "مختارة خصيصاً لك")}</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/categories">
                  {t("View all", "عرض الكل")} <ArrowRight className={`h-4 w-4 ${isAr ? "mr-2 rotate-180" : "ml-2"}`} />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((item) => (
                  <div key={item.en} className="group rounded-2xl border bg-background overflow-hidden hover:shadow-md transition-all flex flex-col">
                    {/* Placeholder image */}
                    <div className="h-44 bg-primary/10 flex items-center justify-center">
                      <span className="text-primary/40 text-4xl font-bold">ZL</span>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <span className="text-xs text-primary font-medium">{isAr ? item.catAr : item.catEn}</span>
                      <h3 className="font-semibold text-sm mt-1 mb-2 flex-1">{isAr ? item.ar : item.en}</h3>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-primary">{item.price}</span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {item.rating}
                        </div>
                      </div>
                      {/* Add to Cart */}
                      <Button size="sm" className="w-full gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        {t("Add to Cart", "أضف للسلة")}
                      </Button>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">{t("Why Zain Lak?", "لماذا زين لك؟")}</h2>
              <p className="text-muted-foreground">{t("Built for modern businesses", "مبني للأعمال الحديثة")}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                    <div key={f.en} className="rounded-2xl border bg-background p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-semibold mb-2">{isAr ? f.ar : f.en}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{isAr ? f.descAr : f.descEn}</p>
                    </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("Ready to get started?", "هل أنت مستعد للبدء؟")}
              </h2>
              <p className="mb-8 opacity-90 max-w-md mx-auto">
                {t(
                    "Join thousands of businesses already running on Zain Lak.",
                    "انضم إلى آلاف الأعمال التي تعمل بالفعل على زين لك."
                )}
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/auth/register">
                  {t("Create your account", "أنشئ حسابك")} <ArrowRight className={`h-4 w-4 ${isAr ? "mr-2 rotate-180" : "ml-2"}`} />
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </div>
  );
}