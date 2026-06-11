"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Globe, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/context/LanguageContext";
import { useAppSelector } from "@/store/hooks";
import { selectCartCount } from "@/store/slices/cartSlice";

// أضف في أعلى الملف
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
const navLinks = [
    { en: "Home",       ar: "الرئيسية",   href: "/" },
    { en: "Categories", ar: "الأقسام",    href: "/categories" },
    { en: "Services",   ar: "الخدمات",    href: "/services" },
    { en: "Contact",    ar: "تواصل معنا", href: "/contact" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { lang, setLang, isAr, t } = useLang();
    const cartCount = useAppSelector(selectCartCount);
    const { theme, setTheme } = useTheme();


    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
                        ZL
                    </div>
                    <span className="font-semibold text-lg tracking-tight">Zain Lak</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href}
                              className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                            {isAr ? link.ar : link.en}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" aria-label="Search">
                        <Search className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Cart" className="relative" asChild>
                        <Link href="/cart">
                            <ShoppingCart className="h-4 w-4" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-medium">
        {cartCount}
      </span>
                            )}
                        </Link>
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        aria-label="Toggle theme"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    </Button>

                    <Button variant="ghost" size="icon" aria-label="Toggle language"
                            onClick={() => setLang(isAr ? "en" : "ar")}>
                        <Globe className="h-4 w-4" />
                    </Button>

                    <div className="hidden md:flex items-center gap-2">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/auth/login">{t("Login", "دخول")}</Link>
                        </Button>
                        <Button size="sm" asChild>
                            <Link href="/auth/register">{t("Sign Up", "إنشاء حساب")}</Link>
                        </Button>
                    </div>

                    <Button variant="ghost" size="icon" className="md:hidden"
                            onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden border-t bg-background px-4 py-4 flex flex-col gap-3">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href}
                              className="text-sm text-muted-foreground hover:text-foreground py-1"
                              onClick={() => setMenuOpen(false)}>
                            {isAr ? link.ar : link.en}
                        </Link>
                    ))}
                    <div className="flex gap-2 pt-2 border-t">
                        <Button variant="outline" size="sm" className="flex-1" asChild>
                            <Link href="/auth/login">{t("Login", "دخول")}</Link>
                        </Button>
                        <Button size="sm" className="flex-1" asChild>
                            <Link href="/auth/register">{t("Sign Up", "إنشاء حساب")}</Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}