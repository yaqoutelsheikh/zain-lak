"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { ShoppingCart, Star, Heart, Share2, Shield, Truck, RotateCcw, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/context/LanguageContext";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";

// بيانات وهمية — ستُستبدل بـ API لاحقاً
const mockProduct = {
    id: "1",
    en: "Premium Wireless Headphones",
    ar: "سماعات لاسلكية بريميوم",
    descEn: "Experience crystal-clear sound with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions for all-day wear.",
    descAr: "استمتع بصوت نقي وعالي الجودة مع سماعاتنا اللاسلكية الفاخرة. تتميز بخاصية إلغاء الضوضاء النشط وعمر بطارية يصل إلى 30 ساعة ووسائد أذن مريحة للاستخدام طوال اليوم.",
    price: 299,
    oldPrice: 399,
    rating: 4.8,
    reviews: 124,
    category: "Products",
    categoryAr: "منتجات",
    inStock: true,
    colors: ["#1a1a1a", "#52b3ac", "#c0c0c0"],
    features: [
        { en: "Active Noise Cancellation", ar: "إلغاء الضوضاء النشط" },
        { en: "30-Hour Battery Life", ar: "بطارية تدوم 30 ساعة" },
        { en: "Bluetooth 5.0", ar: "بلوتوث 5.0" },
        { en: "Foldable Design", ar: "تصميم قابل للطي" },
    ],
};

const perks = [
    { icon: Truck, en: "Free Shipping", ar: "شحن مجاني", descEn: "On orders over SAR 200", descAr: "على الطلبات فوق 200 ريال" },
    { icon: Shield, en: "2-Year Warranty", ar: "ضمان سنتين", descEn: "Full coverage warranty", descAr: "ضمان شامل" },
    { icon: RotateCcw, en: "Easy Returns", ar: "إرجاع سهل", descEn: "30-day return policy", descAr: "سياسة إرجاع 30 يوماً" },
];

export default function ProductPage() {
    const { t, isAr } = useLang();
    const dispatch = useAppDispatch();
    const params = useParams();

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState(0);
    const [wishlisted, setWishlisted] = useState(false);
    const [added, setAdded] = useState(false);

    const product = mockProduct;

    function handleAddToCart() {
        dispatch(addToCart({
            id: product.id,
            title: product.en,
            titleAr: product.ar,
            price: product.price,
            category: product.category,
            quantity,
        }));
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    return (
        <div className="container mx-auto px-4 py-10">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <a href="/" className="hover:text-foreground">{t("Home", "الرئيسية")}</a>
                <ChevronRight className={`h-4 w-4 ${isAr ? "rotate-180" : ""}`} />
                <a href="/categories" className="hover:text-foreground">{t("Categories", "الأقسام")}</a>
                <ChevronRight className={`h-4 w-4 ${isAr ? "rotate-180" : ""}`} />
                <span className="text-foreground font-medium truncate max-w-[160px]">
          {isAr ? product.ar : product.en}
        </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* ── Image ── */}
                <div className="space-y-4">
                    <div className="aspect-square rounded-2xl bg-primary/10 flex items-center justify-center border overflow-hidden relative">
                        <span className="text-primary/30 text-8xl font-bold">ZL</span>
                        {/* Discount Badge */}
                        {product.oldPrice && (
                            <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
                -{Math.round((1 - product.price / product.oldPrice) * 100)}%
              </span>
                        )}
                    </div>
                    {/* Thumbnail placeholders */}
                    <div className="flex gap-3">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-20 w-20 rounded-xl bg-primary/5 border-2 border-transparent hover:border-primary cursor-pointer flex items-center justify-center">
                                <span className="text-primary/20 text-xs font-bold">ZL</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Info ── */}
                <div className="flex flex-col gap-5">

                    {/* Category + Title */}
                    <div>
            <span className="text-xs text-primary font-medium uppercase tracking-wide">
              {isAr ? product.categoryAr : product.category}
            </span>
                        <h1 className="text-3xl font-bold mt-1 leading-tight">
                            {isAr ? product.ar : product.en}
                        </h1>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                    key={s}
                                    className={`h-4 w-4 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-muted-foreground">
              ({product.reviews} {t("reviews", "تقييم")})
            </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-primary">SAR {product.price}</span>
                        {product.oldPrice && (
                            <span className="text-lg text-muted-foreground line-through">SAR {product.oldPrice}</span>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                        {isAr ? product.descAr : product.descEn}
                    </p>

                    {/* Colors */}
                    <div>
                        <p className="text-sm font-medium mb-2">{t("Color", "اللون")}</p>
                        <div className="flex gap-2">
                            {product.colors.map((color, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedColor(i)}
                                    className={`h-8 w-8 rounded-full border-2 transition-all ${selectedColor === i ? "border-primary scale-110" : "border-transparent"}`}
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-2">
                        {product.features.map((f) => (
                            <div key={f.en} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                {isAr ? f.ar : f.en}
                            </div>
                        ))}
                    </div>

                    {/* Quantity + Cart */}
                    <div className="flex items-center gap-3">
                        {/* Quantity */}
                        <div className="flex items-center border rounded-xl overflow-hidden">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-3 py-2 hover:bg-muted transition-colors"
                            >
                                <Minus className="h-4 w-4" />
                            </button>
                            <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-3 py-2 hover:bg-muted transition-colors"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Add to Cart */}
                        <Button className="flex-1 gap-2" size="lg" onClick={handleAddToCart}>
                            <ShoppingCart className="h-5 w-5" />
                            {added ? t("Added! ✓", "تمت الإضافة! ✓") : t("Add to Cart", "أضف للسلة")}
                        </Button>

                        {/* Wishlist */}
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-11 w-11"
                            onClick={() => setWishlisted(!wishlisted)}
                        >
                            <Heart className={`h-5 w-5 ${wishlisted ? "fill-destructive text-destructive" : ""}`} />
                        </Button>

                        {/* Share */}
                        <Button variant="outline" size="icon" className="h-11 w-11">
                            <Share2 className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* In Stock */}
                    <p className={`text-sm font-medium ${product.inStock ? "text-green-600" : "text-destructive"}`}>
                        {product.inStock ? t("✓ In Stock", "✓ متوفر") : t("✗ Out of Stock", "✗ غير متوفر")}
                    </p>

                    {/* Perks */}
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t">
                        {perks.map((perk) => {
                            const Icon = perk.icon;
                            return (
                                <div key={perk.en} className="flex flex-col items-center text-center gap-1">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <p className="text-xs font-medium">{isAr ? perk.ar : perk.en}</p>
                                    <p className="text-xs text-muted-foreground">{isAr ? perk.descAr : perk.descEn}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}