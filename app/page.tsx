"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ArrowLeft, Sparkles, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import {
  PRODUCTS,
  CATEGORIES,
  HERO_IMAGE,
  EDITORIAL_BANNER,
  Product,
} from "./data/products";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartDrawer, { CartItem } from "./components/CartDrawer";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, sortBy, searchQuery]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product: Product, size: string, color: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, size, color, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0].name);
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={showSearch}
        onToggleSearch={() => setShowSearch((s) => !s)}
      />

      {/* Hero Section */}
      <section className="relative w-full h-[56vh] min-h-[380px] sm:h-[75vh] sm:min-h-[520px] max-h-[780px] overflow-hidden bg-[#141413]">
        <Image
          src={HERO_IMAGE}
          alt="تشكيلة نور أكرم الجديدة"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/35 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-[#faf8f5]/15 backdrop-blur-md text-[#faf8f5] text-xs font-medium px-3.5 py-1.5 rounded-full border border-white/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#c49a6c]" />
              مجموعة خريف وشتاء 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#faf8f5] leading-tight">
              أناقة معاصرة
              <br />
              <span className="text-[#c49a6c]">بتفاصيل خالدة</span>
            </h1>
            <p className="text-sm sm:text-base text-[#faf8f5]/80 mt-4 max-w-lg leading-relaxed">
              اكتشف تشكيلة مختارة من المعاطف، البليزرات، والملابس اليومية المصنوعة
              من أجود الخامات الطبيعية لتمنحك حضوراً راقياً في كل مناسبة.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 bg-[#faf8f5] text-[#141413] px-7 py-3.5 rounded-full text-sm font-bold hover:bg-[#c49a6c] hover:text-white transition-colors"
              >
                <span>تسوق التشكيلة</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-[#faf8f5] border border-white/25 px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                استكشف اللوك بوك
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <main id="collection" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-editorial text-xs tracking-[0.25em] uppercase text-[#c49a6c] font-semibold">
              CURATED COLLECTION
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141413] mt-1">
              تشكيلة الموسم المختارة
            </h2>
          </div>

          {/* Filters & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#141413] text-[#faf8f5]"
                        : "bg-[#f2eee8] text-[#141413]/80 hover:bg-[#e7e1d8]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              aria-label="ترتيب المنتجات"
              className="bg-[#f2eee8] text-[#141413] text-xs sm:text-sm font-medium px-4 py-2 rounded-full border border-[#141413]/10 outline-none cursor-pointer"
            >
              <option value="featured">الأكثر تميزاً</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#f2eee8]/50 rounded-3xl">
            <p className="text-lg font-semibold text-[#141413]">
              لا توجد قطع مطابقة لبحثك
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 text-sm text-[#c49a6c] font-semibold underline cursor-pointer"
            >
              عرض جميع المنتجات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onQuickView={setQuickViewProduct}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </main>

      {/* Editorial Lookbook Banner */}
      <section id="lookbook" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative rounded-3xl overflow-hidden bg-[#141413] grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="font-editorial text-xs tracking-[0.25em] uppercase text-[#c49a6c]">
              THE ATELIER STORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#faf8f5] mt-2 leading-snug">
              خياطة متقنة وقطع تدوم لسنوات
            </h2>
            <p className="text-sm text-[#faf8f5]/75 mt-4 leading-relaxed max-w-md">
              نؤمن بأن الأناقة الحقيقية تبدأ من جودة القماش ودقة التفاصيل. كل قطعة
              في نور أكرم مصممة بعناية لتناسب إيقاع حياتك اليومي.
            </p>
            <div className="mt-7">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 bg-[#c49a6c] text-[#141413] px-6 py-3 rounded-full text-sm font-bold hover:bg-[#d4ad82] transition-colors"
              >
                <span>اكتشف المزيد</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full">
            <Image
              src={EDITORIAL_BANNER}
              alt="تفاصيل الأزياء في نور أكرم"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="border-t border-[#141413]/10 bg-[#f2eee8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[#faf8f5] text-[#c49a6c] shadow-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#141413]">شحن سريع ومجاني</h3>
              <p className="text-xs text-[#6e6a64] mt-1">
                توصيل خلال 2-4 أيام عمل لجميع المحافظات، ومجاني للطلبات فوق 2000 ج.م.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[#faf8f5] text-[#c49a6c] shadow-sm">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#141413]">استبدال واسترجاع سهل</h3>
              <p className="text-xs text-[#6e6a64] mt-1">
                إمكانية الاستبدال أو الاسترجاع المجاني خلال 14 يوماً من تاريخ الاستلام.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[#faf8f5] text-[#c49a6c] shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#141413]">خامات أصلية مضمونة</h3>
              <p className="text-xs text-[#6e6a64] mt-1">
                أقمشة طبيعية مختارة بعناية مع ضمان الجودة والتشطيب الفاخر.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141413] text-[#faf8f5] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#c49a6c]/40 shrink-0">
              <Image
                src="/logo.jpg"
                alt="NOUR AKRAM Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold">نور أكرم</span>
              <span className="font-editorial text-xs tracking-[0.2em] text-[#faf8f5]/60">
                NOUR AKRAM
              </span>
            </div>
          </div>
          <p className="text-xs text-[#faf8f5]/60">
            © 2026 نور أكرم للأزياء. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeCartItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
