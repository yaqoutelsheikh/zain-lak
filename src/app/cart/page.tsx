"use client";

import Link from "next/link";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/context/LanguageContext";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
    selectCartItems,
    selectCartTotal,
    selectCartCount,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
} from "@/store/slices/cartSlice";

export default function CartPage() {
    const { t, isAr } = useLang();
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);
    const count = useAppSelector(selectCartCount);

    // ── Empty Cart ──
    if (items.length === 0) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
                <div className="text-center max-w-md">
                    <ShoppingBag className="h-20 w-20 text-muted-foreground/30 mx-auto mb-6" />
                    <h1 className="text-2xl font-bold mb-2">{t("Your cart is empty", "سلتك فارغة")}</h1>
                    <p className="text-muted-foreground mb-8">
                        {t("Looks like you haven't added anything yet.", "يبدو أنك لم تضف أي منتج بعد.")}
                    </p>
                    <Button asChild>
                        <Link href="/categories">
                            {t("Start Shopping", "ابدأ التسوق")}
                            <ArrowRight className={`h-4 w-4 ${isAr ? "mr-2 rotate-180" : "ml-2"}`} />
                        </Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-5xl">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">{t("Shopping Cart", "سلة التسوق")}</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        {count} {t("items", "منتجات")}
                    </p>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive gap-2"
                    onClick={() => dispatch(clearCart())}
                >
                    <Trash2 className="h-4 w-4" />
                    {t("Clear Cart", "إفراغ السلة")}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* ── Items ── */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 rounded-2xl border bg-background p-4 hover:shadow-sm transition-all"
                        >
                            {/* Image */}
                            <div className="h-24 w-24 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <span className="text-primary/30 font-bold text-lg">ZL</span>
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold truncate">{isAr ? item.titleAr : item.title}</p>
                                <p className="text-sm text-muted-foreground">{item.category}</p>
                                <p className="text-primary font-bold mt-1">SAR {item.price}</p>
                            </div>

                            {/* Qty Controls */}
                            <div className="flex flex-col items-end gap-3">
                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    className="text-muted-foreground hover:text-destructive transition-colors"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                                <div className="flex items-center border rounded-xl overflow-hidden text-sm">
                                    <button
                                        onClick={() => dispatch(decreaseQty(item.id))}
                                        className="px-3 py-1.5 hover:bg-muted transition-colors"
                                    >
                                        <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="px-3 py-1.5 font-medium min-w-[2.5rem] text-center">
                    {item.quantity}
                  </span>
                                    <button
                                        onClick={() => dispatch(increaseQty(item.id))}
                                        className="px-3 py-1.5 hover:bg-muted transition-colors"
                                    >
                                        <Plus className="h-3 w-3" />
                                    </button>
                                </div>
                                <p className="text-sm font-semibold">
                                    SAR {item.price * item.quantity}
                                </p>
                            </div>
                        </div>
                    ))}

                    {/* Continue Shopping */}
                    <Button variant="outline" asChild className="w-full mt-2">
                        <Link href="/categories">
                            {t("Continue Shopping", "مواصلة التسوق")}
                        </Link>
                    </Button>
                </div>

                {/* ── Summary ── */}
                <div className="rounded-2xl border bg-background p-6 h-fit sticky top-24 space-y-4">
                    <h2 className="text-lg font-semibold">{t("Order Summary", "ملخص الطلب")}</h2>

                    {/* Items breakdown */}
                    <div className="space-y-2">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate max-w-[150px]">
                  {isAr ? item.titleAr : item.title} × {item.quantity}
                </span>
                                <span>SAR {item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t pt-4 space-y-2 text-sm">
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t("Subtotal", "المجموع الفرعي")}</span>
                            <span>SAR {total}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t("Shipping", "الشحن")}</span>
                            <span className="text-green-600">{t("Free", "مجاني")}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t("Tax (15%)", "الضريبة (15%)")}</span>
                            <span>SAR {(total * 0.15).toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="flex justify-between font-bold text-lg border-t pt-4">
                        <span>{t("Total", "الإجمالي")}</span>
                        <span className="text-primary">SAR {(total * 1.15).toFixed(2)}</span>
                    </div>

                    <Button className="w-full gap-2" size="lg" asChild>
                        <Link href="/checkout">
                            <ShoppingCart className="h-5 w-5" />
                            {t("Proceed to Checkout", "إتمام الطلب")}
                        </Link>
                    </Button>

                    {/* Trust badges */}
                    <div className="flex items-center justify-center gap-4 pt-2 text-xs text-muted-foreground">
                        <span>🔒 {t("Secure Payment", "دفع آمن")}</span>
                        <span>🚚 {t("Free Shipping", "شحن مجاني")}</span>
                    </div>
                </div>

            </div>
        </div>
    );
}