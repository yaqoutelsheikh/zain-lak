"use client";

import Link from "next/link";
import { ShoppingBag, Wrench, CalendarCheck, Building2, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

const categories = [
    {
        icon: ShoppingBag,
        en: "Products",
        ar: "المنتجات",
        descEn: "Browse physical and digital products from top sellers.",
        descAr: "تصفح المنتجات الفيزيائية والرقمية من أفضل البائعين.",
        href: "/categories/products",
        count: 120,
        color: "bg-blue-50 text-blue-600",
    },
    {
        icon: Wrench,
        en: "Services",
        ar: "الخدمات",
        descEn: "Find professional online and offline services.",
        descAr: "اعثر على خدمات مهنية أونلاين وأوفلاين.",
        href: "/categories/services",
        count: 85,
        color: "bg-purple-50 text-purple-600",
    },
    {
        icon: CalendarCheck,
        en: "Bookings",
        ar: "الحجوزات",
        descEn: "Book tours, tickets, hotels and more.",
        descAr: "احجز جولات وتذاكر وفنادق والمزيد.",
        href: "/categories/bookings",
        count: 60,
        color: "bg-green-50 text-green-600",
    },
    {
        icon: Building2,
        en: "Real Estate",
        ar: "العقارات",
        descEn: "Explore property listings and real estate deals.",
        descAr: "استكشف إدراجات العقارات وأفضل الصفقات.",
        href: "/categories/real-estate",
        count: 45,
        color: "bg-orange-50 text-orange-600",
    },
];

export default function CategoriesPage() {
    const { t, isAr } = useLang();
    const [search, setSearch] = useState("");

    const filtered = categories.filter((cat) => {
        const query = search.toLowerCase();
        return (
            cat.en.toLowerCase().includes(query) ||
            cat.ar.includes(query) ||
            cat.descEn.toLowerCase().includes(query) ||
            cat.descAr.includes(query)
        );
    });

    return (
        <div className="container mx-auto px-4 py-12">

            {/* Header */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-3">{t("All Categories", "جميع الأقسام")}</h1>
                <p className="text-muted-foreground max-w-md mx-auto">
                    {t("Explore everything available on Zain Lak", "استكشف كل ما هو متاح في زين لك")}
                </p>
            </div>

            {/* Search */}
            <div className="relative max-w-md mx-auto mb-12">
                <Search className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isAr ? "right-3" : "left-3"}`} />
                <Input
                    placeholder={t("Search categories...", "ابحث في الأقسام...")}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={isAr ? "pr-9" : "pl-9"}
                />
            </div>

            {/* Categories Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    {t("No categories found.", "لا توجد أقسام مطابقة.")}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filtered.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <Link
                                key={cat.href}
                                href={cat.href}
                                className="group rounded-2xl border bg-background p-6 hover:border-primary/50 hover:shadow-md transition-all flex flex-col gap-4"
                            >
                                {/* Icon */}
                                <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${cat.color} group-hover:scale-110 transition-transform`}>
                                    <Icon className="h-7 w-7" />
                                </div>

                                {/* Info */}
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h2 className="font-semibold text-lg">{isAr ? cat.ar : cat.en}</h2>
                                        <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                      {cat.count}+
                    </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {isAr ? cat.descAr : cat.descEn}
                                    </p>
                                </div>

                                {/* Arrow */}
                                <div className="flex items-center gap-1 text-primary text-sm font-medium">
                                    {t("Browse", "تصفح")}
                                    <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isAr ? "rotate-180 group-hover:-translate-x-1 group-hover:translate-x-0" : ""}`} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}