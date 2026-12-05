"use client";

import Image from "next/image";
import { ShoppingBag, Search, Heart, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showSearch: boolean;
  onToggleSearch: () => void;
}

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  showSearch,
  onToggleSearch,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#faf8f5]/90 backdrop-blur-md border-b border-[#141413]/10">
      {/* Top Announcement Bar */}
      <div className="bg-[#141413] text-[#faf8f5] text-xs py-2 px-4 text-center tracking-wide">
        شحن مجاني للطلبات فوق 2,000 ج.م &nbsp;•&nbsp; استبدال واسترجاع مجاني خلال 14 يوماً
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#c49a6c]/40 shadow-sm shrink-0">
            <Image
              src="/logo.jpg"
              alt="NOUR AKRAM Logo"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#141413]">
              نور أكرم
            </span>
            <span className="font-editorial text-sm sm:text-base tracking-[0.2em] uppercase text-[#6e6a64] hidden sm:inline">
              NOUR AKRAM
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#141413]/80">
          <a href="#collection" className="hover:text-[#141413] transition-colors">
            التشكيلة الجديدة
          </a>
          <a href="#collection" className="hover:text-[#141413] transition-colors">
            رجالي
          </a>
          <a href="#collection" className="hover:text-[#141413] transition-colors">
            نسائي
          </a>
          <a href="#lookbook" className="hover:text-[#141413] transition-colors">
            اللوك بوك
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showSearch ? (
            <div className="flex items-center bg-[#f2eee8] rounded-full px-3 py-1.5 border border-[#141413]/15">
              <Search className="w-4 h-4 text-[#6e6a64] ml-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="ابحث عن قطعة..."
                autoFocus
                className="bg-transparent text-sm outline-none w-32 sm:w-44 text-[#141413] placeholder:text-[#6e6a64]"
              />
              <button
                onClick={() => {
                  onSearchChange("");
                  onToggleSearch();
                }}
                aria-label="إغلاق البحث"
                className="text-[#6e6a64] hover:text-[#141413]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onToggleSearch}
              aria-label="بحث"
              className="p-2 rounded-full hover:bg-[#f2eee8] transition-colors text-[#141413]"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          <div className="relative p-2 rounded-full hover:bg-[#f2eee8] transition-colors text-[#141413] hidden sm:flex items-center">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#c49a6c] text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>

          <button
            onClick={onOpenCart}
            aria-label="حقيبة التسوق"
            className="relative flex items-center gap-2 bg-[#141413] text-[#faf8f5] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#2a2927] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">الحقيبة</span>
            {cartCount > 0 && (
              <span className="bg-[#c49a6c] text-[#141413] text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
