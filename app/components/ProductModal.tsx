"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ShoppingBag, Check } from "lucide-react";
import { Product } from "../data/products";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");

  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [product]);

  if (!product) return null;

  const activeSize = selectedSize || product.sizes[1] || product.sizes[0];
  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];
  const activeColor = activeColorObj.name;
  const activeImage = activeColorObj.image || product.image;

  const handleAdd = () => {
    onAddToCart(product, activeSize, activeColor);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain bg-[#faf8f5] rounded-2xl sm:rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 w-9 h-9 rounded-full bg-[#faf8f5]/90 backdrop-blur-sm flex items-center justify-center text-[#141413] hover:bg-white transition-colors cursor-pointer shadow"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative h-72 sm:h-96 md:h-auto md:min-h-[460px] w-full bg-[#f2eee8] shrink-0">
          <Image
            src={activeImage}
            alt={`${product.name} - ${activeColor}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-center p-2 transition-all duration-300"
          />
        </div>

        {/* Details */}
        <div className="p-5 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <span className="text-xs font-medium text-[#c49a6c] tracking-wide">
              {product.categoryLabel}
            </span>
            <h2 className="text-2xl font-bold text-[#141413] mt-1">
              {product.name}
            </h2>
            <p className="font-editorial text-sm text-[#6e6a64] tracking-wider uppercase mt-0.5">
              {product.nameEn}
            </p>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-2xl font-bold text-[#141413]">
                {product.price.toLocaleString("en-US")} ج.م
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#6e6a64] line-through">
                  {product.originalPrice.toLocaleString("en-US")} ج.م
                </span>
              )}
            </div>

            <p className="text-sm text-[#6e6a64] leading-relaxed mt-4">
              {product.description}
            </p>

            <p className="text-xs text-[#141413]/70 mt-3 bg-[#f2eee8] px-3 py-2 rounded-lg inline-block">
              الخامة: {product.material}
            </p>

            {/* Color Selector */}
            <div className="mt-5">
              <span className="text-xs font-semibold text-[#141413] block mb-2">
                اللون: <span className="text-[#6e6a64]">{activeColor}</span>
              </span>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c) => {
                  const isSelected = activeColor === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border transition-transform cursor-pointer ${
                        isSelected
                          ? "border-[#141413] scale-110 ring-2 ring-[#c49a6c]/50"
                          : "border-[#141413]/20"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {isSelected && (
                        <Check
                          className={`w-3.5 h-3.5 ${
                            c.hex === "#ffffff" || c.hex === "#ede6dc" || c.hex === "#f0ede6"
                              ? "text-[#141413]"
                              : "text-white"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <span className="text-xs font-semibold text-[#141413] block mb-2">
                المقاس:
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = activeSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-10 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#141413] text-[#faf8f5] border-[#141413]"
                          : "bg-transparent text-[#141413] border-[#141413]/20 hover:border-[#141413]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-[#141413] text-[#faf8f5] py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2a2927] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>أضف إلى الحقيبة</span>
          </button>
        </div>
      </div>
    </div>
  );
}
