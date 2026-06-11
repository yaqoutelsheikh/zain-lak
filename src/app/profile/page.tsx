"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
    User, Mail, Phone, MapPin, ShoppingBag,
    Settings, LogOut, Edit2, Save, X, Package,
    Heart, Bell, Shield, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLang } from "@/context/LanguageContext";

const tabs = [
    { id: "profile", en: "Profile",   ar: "الملف الشخصي", icon: User },
    { id: "orders",  en: "Orders",    ar: "طلباتي",        icon: ShoppingBag },
    { id: "wishlist",en: "Wishlist",  ar: "المفضلة",       icon: Heart },
    { id: "settings",en: "Settings",  ar: "الإعدادات",     icon: Settings },
];

// بيانات وهمية للطلبات
const mockOrders = [
    { id: "#1001", date: "2026-05-10", status: "delivered", statusAr: "تم التوصيل", total: 299, items: 1 },
    { id: "#1002", date: "2026-05-22", status: "processing", statusAr: "قيد المعالجة", total: 199, items: 2 },
    { id: "#1003", date: "2026-06-01", status: "shipped", statusAr: "تم الشحن", total: 549, items: 3 },
];

const statusColors: Record<string, string> = {
    delivered:  "bg-green-100 text-green-700",
    processing: "bg-yellow-100 text-yellow-700",
    shipped:    "bg-blue-100 text-blue-700",
    cancelled:  "bg-red-100 text-red-700",
};

export default function ProfilePage() {
    const { t, isAr } = useLang();
    const { data: session, status } = useSession();
    const router = useRouter();

    const [activeTab, setActiveTab] = useState("profile");
    const [editing, setEditing] = useState(false);
    const [profile, setProfile] = useState({
        name:    session?.user?.name  ?? "Test User",
        email:   session?.user?.email ?? "test@zainlak.com",
        phone:   "+966 50 000 0000",
        city:    "Riyadh",
        address: "King Fahd Road, Building 5",
    });

    // لو غير مسجّل → روّحه للـ login
    if (status === "unauthenticated") {
        router.push("/auth/login");
        return null;
    }

    if (status === "loading") {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
                <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-5xl">

            {/* Header Card */}
            <div className="rounded-2xl border bg-background p-6 mb-8 flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold shrink-0">
                    {profile.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <h1 className="text-2xl font-bold truncate">{profile.name}</h1>
                    <p className="text-muted-foreground text-sm">{profile.email}</p>
                    <span className="inline-block mt-2 text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
            {t("Member", "عضو")}
          </span>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive gap-2 hidden md:flex"
                    onClick={() => signOut({ callbackUrl: "/" })}
                >
                    <LogOut className="h-4 w-4" />
                    {t("Sign Out", "تسجيل الخروج")}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                {/* ── Sidebar Tabs ── */}
                <div className="rounded-2xl border bg-background p-3 h-fit space-y-1">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                    activeTab === tab.id
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                {isAr ? tab.ar : tab.en}
                            </button>
                        );
                    })}
                    <div className="pt-2 border-t mt-2">
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                        >
                            <LogOut className="h-4 w-4" />
                            {t("Sign Out", "تسجيل الخروج")}
                        </button>
                    </div>
                </div>

                {/* ── Content ── */}
                <div className="md:col-span-3">

                    {/* Profile Tab */}
                    {activeTab === "profile" && (
                        <div className="rounded-2xl border bg-background p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold">{t("Personal Information", "المعلومات الشخصية")}</h2>
                                {!editing ? (
                                    <Button variant="outline" size="sm" gap-2 onClick={() => setEditing(true)}>
                                        <Edit2 className="h-4 w-4 mr-1" />
                                        {t("Edit", "تعديل")}
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button size="sm" onClick={() => setEditing(false)}>
                                            <Save className="h-4 w-4 mr-1" />
                                            {t("Save", "حفظ")}
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => setEditing(false)}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { key: "name",    icon: User,    en: "Full Name",   ar: "الاسم الكامل" },
                                    { key: "email",   icon: Mail,    en: "Email",       ar: "البريد الإلكتروني" },
                                    { key: "phone",   icon: Phone,   en: "Phone",       ar: "رقم الجوال" },
                                    { key: "city",    icon: MapPin,  en: "City",        ar: "المدينة" },
                                ].map((field) => {
                                    const Icon = field.icon;
                                    return (
                                        <div key={field.key} className="space-y-1.5">
                                            <Label>{isAr ? field.ar : field.en}</Label>
                                            {editing ? (
                                                <Input
                                                    value={profile[field.key as keyof typeof profile]}
                                                    onChange={e => setProfile({ ...profile, [field.key]: e.target.value })}
                                                />
                                            ) : (
                                                <div className="flex items-center gap-2 rounded-xl border bg-muted/30 px-3 py-2 text-sm">
                                                    <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                                                    <span>{profile[field.key as keyof typeof profile]}</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label>{t("Address", "العنوان")}</Label>
                                    {editing ? (
                                        <Input
                                            value={profile.address}
                                            onChange={e => setProfile({ ...profile, address: e.target.value })}
                                        />
                                    ) : (
                                        <div className="flex items-center gap-2 rounded-xl border bg-muted/30 px-3 py-2 text-sm">
                                            <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                                            <span>{profile.address}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === "orders" && (
                        <div className="rounded-2xl border bg-background p-6 space-y-4">
                            <h2 className="text-lg font-semibold">{t("My Orders", "طلباتي")}</h2>
                            {mockOrders.length === 0 ? (
                                <div className="text-center py-10 text-muted-foreground">
                                    <Package className="h-12 w-12 mx-auto mb-3 opacity-30" />
                                    <p>{t("No orders yet.", "لا توجد طلبات بعد.")}</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {mockOrders.map((order) => (
                                        <div key={order.id} className="flex items-center justify-between rounded-xl border p-4 hover:border-primary/40 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <ShoppingBag className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-sm">{order.id}</p>
                                                    <p className="text-xs text-muted-foreground">{order.date} · {order.items} {t("items", "منتجات")}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                          {isAr ? order.statusAr : order.status}
                        </span>
                                                <span className="font-bold text-sm text-primary">SAR {order.total}</span>
                                                <ChevronRight className={`h-4 w-4 text-muted-foreground ${isAr ? "rotate-180" : ""}`} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Wishlist Tab */}
                    {activeTab === "wishlist" && (
                        <div className="rounded-2xl border bg-background p-6">
                            <h2 className="text-lg font-semibold mb-4">{t("My Wishlist", "قائمة المفضلة")}</h2>
                            <div className="text-center py-10 text-muted-foreground">
                                <Heart className="h-12 w-12 mx-auto mb-3 opacity-30" />
                                <p>{t("Your wishlist is empty.", "قائمة المفضلة فارغة.")}</p>
                                <Button variant="outline" className="mt-4" asChild>
                                    <a href="/categories">{t("Browse Products", "تصفح المنتجات")}</a>
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="rounded-2xl border bg-background p-6 space-y-4">
                            <h2 className="text-lg font-semibold">{t("Settings", "الإعدادات")}</h2>
                            {[
                                { icon: Bell,    en: "Notifications",   ar: "الإشعارات",        descEn: "Manage your notification preferences", descAr: "إدارة تفضيلات الإشعارات" },
                                { icon: Shield,  en: "Privacy",         ar: "الخصوصية",         descEn: "Control your privacy settings",        descAr: "التحكم في إعدادات الخصوصية" },
                                { icon: Settings,en: "Preferences",     ar: "التفضيلات",        descEn: "Language, currency and display",        descAr: "اللغة والعملة والعرض" },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <button
                                        key={item.en}
                                        className="w-full flex items-center gap-4 rounded-xl border p-4 hover:border-primary/40 hover:bg-muted/30 transition-colors text-start"
                                    >
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-sm">{isAr ? item.ar : item.en}</p>
                                            <p className="text-xs text-muted-foreground">{isAr ? item.descAr : item.descEn}</p>
                                        </div>
                                        <ChevronRight className={`h-4 w-4 text-muted-foreground ${isAr ? "rotate-180" : ""}`} />
                                    </button>
                                );
                            })}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}