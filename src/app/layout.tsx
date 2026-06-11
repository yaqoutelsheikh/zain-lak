import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import ReduxProvider from "@/store/ReduxProvider";
import SessionProvider from "@/components/layout/SessionProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Zain Lak — Business Platform",
    description: "A complete multi-tenant business platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
            <SessionProvider>
                <ReduxProvider>
                    <LanguageProvider>
                        <Header />
                        <main className="flex-1">{children}</main>
                        <Footer />
                    </LanguageProvider>
                </ReduxProvider>
            </SessionProvider>
        </ThemeProvider>
        </body>
        </html>
    );
}