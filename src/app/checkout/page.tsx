"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, CreditCard, MapPin, User, Mail, Phone, Lock, Loader2, ChevronRight, Trash2 } from "lucide-react";
import {useLang} from "@/context/LanguageContext";
import {useAppDispatch, useAppSelector} from "@/store/hooks";
import {decreaseQty, increaseQty, removeFromCart, selectCartItems, selectCartTotal} from "@/store/slices/cartSlice";
import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
const steps = [
    { id: 1, en: "Cart",     ar: "السلة" },
    { id: 2, en: "Shipping", ar: "الشحن" },
    { id: 3, en: "Payment",  ar: "الدفع" },
];

export default function CheckoutPage() {
    const { t, isAr } = useLang();
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    // Shipping form
    const [shipping, setShipping] = useState({
        name: "", email: "", phone: "", address: "", city: "", zip: "",
    });

    // Payment form
    const [payment, setPayment] = useState({
        cardNumber: "", expiry: "", cvv: "", cardName: "",
    });

    function handleOrder() {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setDone(true);
        }, 2000);
    }

    // ── Order Success ──
    if (done) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
                <div className="text-center max-w-md">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 text-4xl mx-auto mb-6">
                        ✓
                    </div>
                    <h1 className="text-3xl font-bold mb-3">{t("Order Placed!", "تم الطلب!")}</h1>
                    <p className="text-muted-foreground mb-8">
                        {t("Thank you for your order. You'll receive a confirmation email shortly.", "شكراً لطلبك. ستصلك رسالة تأكيد على بريدك الإلكتروني قريباً.")}
                    </p>
                    <Button asChild>
                        <Link href="/public">{t("Back to Home", "العودة للرئيسية")}</Link>
                    </Button>
                </div>
            </div>
        );
    }

    // ── Empty Cart ──
    if (items.length === 0) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
                <div className="text-center max-w-md">
                    <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h1 className="text-2xl font-bold mb-2">{t("Your cart is empty", "سلتك فارغة")}</h1>
                    <p className="text-muted-foreground mb-6">
                        {t("Add some products before checkout.", "أضف بعض المنتجات قبل الدفع.")}
                    </p>
                    <Button asChild>
                        <Link href="/categories">{t("Browse Categories", "تصفح الأقسام")}</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-5xl">

            {/* Title */}
            <h1 className="text-3xl font-bold mb-8">{t("Checkout", "إتمام الطلب")}</h1>

            {/* Steps */}
            <div className="flex items-center gap-2 mb-10">
                {steps.map((s, i) => (
                    <div key={s.id} className="flex items-center gap-2">
                        <button
                            onClick={() => s.id < step && setStep(s.id)}
                            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                                step === s.id ? "text-primary" : step > s.id ? "text-green-600" : "text-muted-foreground"
                            }`}
                        >
                            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                step === s.id ? "bg-primary text-primary-foreground" :
                                    step > s.id ? "bg-green-600 text-white" : "bg-muted text-muted-foreground"
                            }`}>
                                {step > s.id ? "✓" : s.id}
                            </div>
                            {isAr ? s.ar : s.en}
                        </button>
                        {i < steps.length - 1 && (
                            <ChevronRight className={`h-4 w-4 text-muted-foreground ${isAr ? "rotate-180" : ""}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* ── Left: Steps Content ── */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Step 1: Cart */}
                    {step === 1 && (
                        <div className="rounded-2xl border bg-background p-6 space-y-4">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <ShoppingCart className="h-5 w-5 text-primary" />
                                {t("Your Cart", "سلتك")}
                            </h2>
                            {items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 py-3 border-b last:border-0">
                                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="text-primary/40 text-xs font-bold">ZL</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm truncate">{isAr ? item.titleAr : item.title}</p>
                                        <p className="text-xs text-muted-foreground">{item.category}</p>
                                        <p className="text-primary font-bold text-sm mt-1">SAR {item.price}</p>
                                    </div>
                                    {/* Qty Controls */}
                                    <div className="flex items-center border rounded-lg overflow-hidden text-sm">
                                        <button onClick={() => dispatch(decreaseQty(item.id))} className="px-2 py-1 hover:bg-muted">−</button>
                                        <span className="px-3 py-1 font-medium">{item.quantity}</span>
                                        <button onClick={() => dispatch(increaseQty(item.id))} className="px-2 py-1 hover:bg-muted">+</button>
                                    </div>
                                    <button onClick={() => dispatch(removeFromCart(item.id))} className="text-muted-foreground hover:text-destructive transition-colors">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                            <Button className="w-full mt-2" onClick={() => setStep(2)}>
                                {t("Continue to Shipping", "المتابعة للشحن")}
                            </Button>
                        </div>
                    )}

                    {/* Step 2: Shipping */}
                    {step === 2 && (
                        <div className="rounded-2xl border bg-background p-6 space-y-4">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary" />
                                {t("Shipping Information", "معلومات الشحن")}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>{t("Full Name", "الاسم الكامل")}</Label>
                                    <div className="relative">
                                        <User className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isAr ? "right-3" : "left-3"}`} />
                                        <Input className={isAr ? "pr-9" : "pl-9"} value={shipping.name} onChange={e => setShipping({...shipping, name: e.target.value})} placeholder={t("John Doe", "محمد أحمد")} />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>{t("Email", "البريد الإلكتروني")}</Label>
                                    <div className="relative">
                                        <Mail className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isAr ? "right-3" : "left-3"}`} />
                                        <Input className={isAr ? "pr-9" : "pl-9"} type="email" value={shipping.email} onChange={e => setShipping({...shipping, email: e.target.value})} placeholder="you@example.com" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>{t("Phone", "رقم الجوال")}</Label>
                                    <div className="relative">
                                        <Phone className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isAr ? "right-3" : "left-3"}`} />
                                        <Input className={isAr ? "pr-9" : "pl-9"} value={shipping.phone} onChange={e => setShipping({...shipping, phone: e.target.value})} placeholder="+966 5x xxx xxxx" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>{t("City", "المدينة")}</Label>
                                    <Input value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} placeholder={t("Riyadh", "الرياض")} />
                                </div>
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label>{t("Address", "العنوان")}</Label>
                                    <Input value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} placeholder={t("Street, Building, Apartment", "الشارع، المبنى، الشقة")} />
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button variant="outline" onClick={() => setStep(1)}>{t("Back", "رجوع")}</Button>
                                <Button className="flex-1" onClick={() => setStep(3)}>{t("Continue to Payment", "المتابعة للدفع")}</Button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Payment */}
                    {step === 3 && (
                        <div className="rounded-2xl border bg-background p-6 space-y-4">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-primary" />
                                {t("Payment Details", "تفاصيل الدفع")}
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                <div className="space-y-1.5">
                                    <Label>{t("Card Number", "رقم البطاقة")}</Label>
                                    <Input value={payment.cardNumber} onChange={e => setPayment({...payment, cardNumber: e.target.value})} placeholder="1234 5678 9012 3456" maxLength={19} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>{t("Cardholder Name", "اسم حامل البطاقة")}</Label>
                                    <Input value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})} placeholder={t("John Doe", "محمد أحمد")} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label>{t("Expiry Date", "تاريخ الانتهاء")}</Label>
                                        <Input value={payment.expiry} onChange={e => setPayment({...payment, expiry: e.target.value})} placeholder="MM/YY" maxLength={5} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label>CVV</Label>
                                        <div className="relative">
                                            <Lock className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isAr ? "right-3" : "left-3"}`} />
                                            <Input className={isAr ? "pr-9" : "pl-9"} value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value})} placeholder="123" maxLength={4} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button variant="outline" onClick={() => setStep(2)}>{t("Back", "رجوع")}</Button>
                                <Button className="flex-1 gap-2" onClick={handleOrder} disabled={loading}>
                                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                                    {t("Place Order", "تأكيد الطلب")}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Right: Order Summary ── */}
                <div className="rounded-2xl border bg-background p-6 h-fit space-y-4 sticky top-24">
                    <h2 className="text-lg font-semibold">{t("Order Summary", "ملخص الطلب")}</h2>
                    <div className="space-y-2">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate max-w-[150px]">
                  {isAr ? item.titleAr : item.title} × {item.quantity}
                </span>
                                <span className="font-medium">SAR {item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-3 space-y-2 text-sm">
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t("Subtotal", "المجموع الفرعي")}</span>
                            <span>SAR {total}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t("Shipping", "الشحن")}</span>
                            <span className="text-green-600">{t("Free", "مجاني")}</span>
                        </div>
                        <div className="flex justify-between font-bold text-base pt-2 border-t">
                            <span>{t("Total", "الإجمالي")}</span>
                            <span className="text-primary">SAR {total}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}