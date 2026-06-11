"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

const footerLinks = [
    {
        en: "Company", ar: "الشركة",
        links: [
            { en: "About",   ar: "من نحن",       href: "/about" },
            { en: "Contact", ar: "تواصل معنا",   href: "/contact" },
            { en: "Blog",    ar: "المدونة",       href: "/blog" },
        ],
    },
    {
        en: "Support", ar: "الدعم",
        links: [
            { en: "Help Center",    ar: "مركز المساعدة",    href: "/help" },
            { en: "Privacy Policy", ar: "سياسة الخصوصية",  href: "/privacy" },
            { en: "Terms",          ar: "شروط الاستخدام",  href: "/terms" },
        ],
    },
];

export default function Footer() {
    const { isAr, t } = useLang();

    return (
        <footer className="border-t bg-muted/30 mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
                                ZL
                            </div>
                            <span className="font-semibold text-lg">Zain Lak</span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                            {t(
                                "A complete business platform to launch, manage, and grow your store from one place.",
                                "منصة أعمال متكاملة لإطلاق متجرك وإدارته وتنميته من مكان واحد."
                            )}
                        </p>
                    </div>

                    {/* Links */}
                    {footerLinks.map((section) => (
                        <div key={section.en}>
                            <h3 className="text-sm font-semibold mb-3">
                                {isAr ? section.ar : section.en}
                            </h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href}
                                              className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                            {isAr ? link.ar : link.en}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-10 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Zain Lak. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</p>
                    <p>{t("Built for better business", "صُنع لأعمال أفضل")}</p>
                </div>
            </div>
        </footer>
    );
}