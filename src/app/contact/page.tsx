"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLang } from "@/context/LanguageContext";

const contactInfo = [
    {
        icon: Mail,
        en: "Email Us",
        ar: "راسلنا",
        descEn: "support@zainlak.com",
        descAr: "support@zainlak.com",
        color: "bg-blue-50 text-blue-600",
    },
    {
        icon: Phone,
        en: "Call Us",
        ar: "اتصل بنا",
        descEn: "+966 50 000 0000",
        descAr: "+966 50 000 0000",
        color: "bg-green-50 text-green-600",
    },
    {
        icon: MapPin,
        en: "Visit Us",
        ar: "زورنا",
        descEn: "Riyadh, Saudi Arabia",
        descAr: "الرياض، المملكة العربية السعودية",
        color: "bg-orange-50 text-orange-600",
    },
    {
        icon: Clock,
        en: "Working Hours",
        ar: "ساعات العمل",
        descEn: "Sun – Thu, 9AM – 6PM",
        descAr: "الأحد – الخميس، 9ص – 6م",
        color: "bg-purple-50 text-purple-600",
    },
];

export default function ContactPage() {
    const { t, isAr } = useLang();

    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSent(true);
        }, 1500);
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">

            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-3">{t("Contact Us", "تواصل معنا")}</h1>
                <p className="text-muted-foreground max-w-md mx-auto">
                    {t(
                        "We're here to help. Send us a message and we'll get back to you as soon as possible.",
                        "نحن هنا للمساعدة. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن."
                    )}
                </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {contactInfo.map((info) => {
                    const Icon = info.icon;
                    return (
                        <div key={info.en} className="rounded-2xl border bg-background p-5 flex flex-col items-center text-center gap-3">
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${info.color}`}>
                                <Icon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm">{isAr ? info.ar : info.en}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{isAr ? info.descAr : info.descEn}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Form + Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Form */}
                <div className="rounded-2xl border bg-background p-8">
                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                        <MessageCircle className="h-5 w-5 text-primary" />
                        {t("Send a Message", "أرسل رسالة")}
                    </h2>

                    {sent ? (
                        <div className="flex flex-col items-center text-center py-10 gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 text-3xl">
                                ✓
                            </div>
                            <h3 className="text-lg font-semibold">{t("Message Sent!", "تم إرسال الرسالة!")}</h3>
                            <p className="text-muted-foreground text-sm">
                                {t("We'll get back to you within 24 hours.", "سنرد عليك خلال 24 ساعة.")}
                            </p>
                            <Button variant="outline" onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>
                                {t("Send Another", "إرسال رسالة أخرى")}
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>{t("Full Name", "الاسم الكامل")}</Label>
                                    <Input
                                        placeholder={t("John Doe", "محمد أحمد")}
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>{t("Email", "البريد الإلكتروني")}</Label>
                                    <Input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={e => setForm({ ...form, email: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label>{t("Subject", "الموضوع")}</Label>
                                <Input
                                    placeholder={t("How can we help?", "كيف يمكننا مساعدتك؟")}
                                    value={form.subject}
                                    onChange={e => setForm({ ...form, subject: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label>{t("Message", "الرسالة")}</Label>
                                <textarea
                                    rows={5}
                                    placeholder={t("Write your message here...", "اكتب رسالتك هنا...")}
                                    value={form.message}
                                    onChange={e => setForm({ ...form, message: e.target.value })}
                                    required
                                    className="w-full rounded-xl border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                                />
                            </div>

                            <Button type="submit" className="w-full gap-2" disabled={loading}>
                                {loading
                                    ? <Loader2 className="h-4 w-4 animate-spin" />
                                    : <Send className="h-4 w-4" />
                                }
                                {t("Send Message", "إرسال الرسالة")}
                            </Button>
                        </form>
                    )}
                </div>

                {/* Map Placeholder */}
                <div className="rounded-2xl border bg-muted/30 overflow-hidden flex flex-col">
                    <div className="flex-1 flex items-center justify-center bg-primary/5 min-h-[300px] relative">
                        <div className="text-center">
                            <MapPin className="h-12 w-12 text-primary/40 mx-auto mb-3" />
                            <p className="text-muted-foreground text-sm">
                                {t("Riyadh, Saudi Arabia", "الرياض، المملكة العربية السعودية")}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                {t("Map will be embedded here", "سيتم تضمين الخريطة هنا")}
                            </p>
                        </div>
                    </div>
                    {/* Quick Links */}
                    <div className="p-6 border-t space-y-3">
                        <p className="font-semibold text-sm">{t("Quick Links", "روابط سريعة")}</p>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { en: "Help Center", ar: "مركز المساعدة", href: "/help" },
                                { en: "Privacy Policy", ar: "سياسة الخصوصية", href: "/privacy" },
                                { en: "Terms of Service", ar: "شروط الاستخدام", href: "/terms" },
                                { en: "FAQ", ar: "الأسئلة الشائعة", href: "/faq" },
                            ].map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm text-primary hover:underline"
                                >
                                    {isAr ? link.ar : link.en}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}