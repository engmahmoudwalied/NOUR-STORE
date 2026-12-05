"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { Product } from "../data/products";

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (index: number, delta: number) => void;
  onRemove: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 2000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#faf8f5] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#141413]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#141413]" />
            <h2 className="text-lg font-bold text-[#141413]">حقيبة التسوق</h2>
            <span className="text-xs text-[#6e6a64]">
              ({items.reduce((s, i) => s + i.quantity, 0)} قطع)
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق الحقيبة"
            className="p-2 rounded-full hover:bg-[#f2eee8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && !checkedOut && (
          <div className="px-5 py-3 bg-[#f2eee8]/70 border-b border-[#141413]/10">
            <p className="text-xs text-[#141413] mb-2">
              {remainingForFreeShipping === 0
                ? "مبروك! حصلت على شحن مجاني لطلبك 🎉"
                : `أضف منتجات بقيمة ${remainingForFreeShipping.toLocaleString(
                    "en-US"
                  )} ج.م للحصول على شحن مجاني`}
            </p>
            <div className="w-full h-1.5 bg-[#141413]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#c49a6c] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-600" />
              <h3 className="text-xl font-bold text-[#141413]">
                تم تأكيد طلبك بنجاح!
              </h3>
              <p className="text-sm text-[#6e6a64] max-w-xs">
                شكراً لتسوقك من متجر نور أكرم. سنتواصل معك قريباً لتأكيد موعد التوصيل.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-[#6e6a64]">
              <ShoppingBag className="w-12 h-12 opacity-30" />
              <p className="text-base font-medium text-[#141413]">
                حقيبة التسوق فارغة حالياً
              </p>
              <p className="text-xs max-w-xs">
                تصفح التشكيلة الجديدة واختر القطع التي تناسب ذوقك.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-3.5 p-3 rounded-2xl bg-[#f2eee8]/60 border border-[#141413]/5"
                >
                  <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#f2eee8] shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-[#141413]">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-[#6e6a64] mt-0.5">
                          المقاس: {item.size} • اللون: {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove(idx)}
                        aria-label="حذف المنتج"
                        className="text-[#6e6a64] hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-[#faf8f5] rounded-lg border border-[#141413]/15 px-2 py-1">
                        <button
                          onClick={() => onUpdateQty(idx, -1)}
                          className="p-0.5 hover:text-[#c49a6c] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(idx, 1)}
                          className="p-0.5 hover:text-[#c49a6c] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#141413]">
                        {(item.product.price * item.quantity).toLocaleString(
                          "en-US"
                        )}{" "}
                        ج.م
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-5 border-t border-[#141413]/10 bg-[#faf8f5] flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6e6a64]">الإجمالي الفرعي</span>
              <span className="text-lg font-bold text-[#141413]">
                {subtotal.toLocaleString("en-US")} ج.م
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-[#141413] text-[#faf8f5] py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#2a2927] transition-colors cursor-pointer"
            >
              إتمام الطلب الآن
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
