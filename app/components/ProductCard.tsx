"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: ProductCardProps) {
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const currentImage = product.colors[activeColorIdx]?.image || product.image;

  return (
    <div className="group flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#f2eee8]">
        <Image
          src={currentImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain object-center p-2 transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 right-3 bg-[#faf8f5]/95 backdrop-blur-sm text-[#141413] text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(product.id)}
          aria-label="أضف للمفضلة"
          className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#faf8f5]/90 backdrop-blur-sm flex items-center justify-center text-[#141413] hover:scale-110 transition-transform cursor-pointer shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? "fill-[#c49a6c] text-[#c49a6c]" : ""
            }`}
          />
        </button>

        {/* Action Bar (always visible on mobile, hover on desktop) */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => onQuickAdd(product)}
            className="flex-1 bg-[#141413] text-[#faf8f5] text-xs font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#2a2927] transition-colors cursor-pointer shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>أضف للحقيبة</span>
          </button>
          <button
            onClick={() => onQuickView(product)}
            aria-label="معاينة سريعة"
            className="bg-[#faf8f5]/95 backdrop-blur-sm text-[#141413] p-2.5 rounded-xl hover:bg-white transition-colors cursor-pointer shadow-lg"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between text-xs text-[#6e6a64]">
          <span>{product.categoryLabel}</span>
          <div className="flex items-center gap-1.5">
            {product.colors.map((c, idx) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => setActiveColorIdx(idx)}
                title={c.name}
                aria-label={`اختر لون ${c.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  activeColorIdx === idx
                    ? "border-[#141413] scale-110 ring-1 ring-[#c49a6c]"
                    : "border-[#141413]/20"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => onQuickView(product)}
          className="text-right font-semibold text-base text-[#141413] hover:text-[#c49a6c] transition-colors cursor-pointer"
        >
          {product.name}
        </button>

        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-bold text-sm text-[#141413]">
            {product.price.toLocaleString("en-US")} ج.م
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#6e6a64] line-through">
              {product.originalPrice.toLocaleString("en-US")} ج.م
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
