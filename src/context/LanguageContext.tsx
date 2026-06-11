"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "ar";

interface LanguageContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
    isAr: boolean;
    t: (en: string, ar: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>("en");
    const isAr = lang === "ar";
    const t = (en: string, ar: string) => (isAr ? ar : en);

    return (
        <LanguageContext.Provider value={{ lang, setLang, isAr, t }}>
            <div dir={isAr ? "rtl" : "ltr"}>{children}</div>
        </LanguageContext.Provider>
    );
}

export function useLang() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
    return ctx;
}