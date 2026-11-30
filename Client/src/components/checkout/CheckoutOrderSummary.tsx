"use client";

import Image from "next/image";
import { Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import type { CartItem } from "@/context/FixTurboContext";

interface CheckoutOrderSummaryProps {
  cartItems: CartItem[];
  initialSubtotal: number;
  discountAmount: number;
  perProductDeliveryFee: number;
  deliveryFee: number;
  grandTotal: number;
  updateQuantity: (partId: string, quantity: number) => void;
  removeFromCart: (partId: string) => void;
}

export function CheckoutOrderSummary({
  cartItems,
  initialSubtotal,
  discountAmount,
  perProductDeliveryFee,
  deliveryFee,
  grandTotal,
  updateQuantity,
  removeFromCart,
}: CheckoutOrderSummaryProps) {
  return (
    <aside className="lg:col-span-5 lg:sticky lg:top-[132px]">
      <div className="bg-white rounded-[4px] border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#0054A6] to-[#053A7A] text-white px-6 py-4 flex items-center justify-between">
          <h2 className="font-heading text-xl font-extrabold">অর্ডার সারাংশ</h2>
          <span className="px-2.5 py-0.5 rounded-[4px] bg-white/15 text-xs font-bold text-white">
            {cartItems.reduce((s, i) => s + i.quantity, 0)} টি পণ্য
          </span>
        </div>

        <div className="p-6 space-y-4 max-h-[360px] overflow-y-auto divide-y divide-[#E2E8F0]">
          {cartItems.map(({ part, quantity }) => (
            <div key={part.id} className="pt-4 first:pt-0 flex gap-3">
              <div className="relative w-16 h-16 rounded-[4px] overflow-hidden bg-[#F4F6F9] border border-[#E2E8F0] shrink-0">
                <Image src={part.images[0]} alt={part.name} fill sizes="64px" className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[#0B192C] line-clamp-1">{part.name}</p>
                <p className="text-xs text-slate-500">{part.brand}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="inline-flex items-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(part.id, quantity - 1)}
                      aria-label={`${part.name}-এর পরিমাণ কমান`}
                      className="p-1 text-slate-600 hover:text-[#0B192C] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <span className="px-2 text-xs font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(part.id, quantity + 1)}
                      aria-label={`${part.name}-এর পরিমাণ বাড়ান`}
                      className="p-1 text-slate-600 hover:text-[#0B192C] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 tabular-nums">
                    <span className="font-bold text-sm text-[#0B192C]">
                      ৳{(part.price * quantity).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(part.id)}
                      aria-label={`${part.name} সরান`}
                      className="text-slate-400 hover:text-[#D91E2A] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-[#F4F6F9] border-t border-[#E2E8F0] space-y-3 text-sm tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>সাবটোটাল</span>
            <span className="font-semibold text-[#0B192C]">
              ৳{initialSubtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>মোট ছাড়</span>
            <span className="font-semibold text-emerald-700">
              -৳{discountAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>
                ডেলিভারি চার্জ ({cartItems.length}টি পণ্য × ৳{perProductDeliveryFee})
              </span>
            </span>
            <span className="font-semibold text-[#0B192C]">
              ৳{deliveryFee.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between text-lg font-extrabold text-[#0B192C] pt-3 border-t border-[#E2E8F0]">
            <span>মোট পরিশোধযোগ্য</span>
            <span className="text-[#D91E2A] font-heading text-2xl">
              ৳{grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
          >
            অর্ডার নিশ্চিত করুন
          </button>

          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>১০০% জেনুইন পার্টস • তাৎক্ষণিক বিকাশ ও নগদ পেমেন্ট যাচাই</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
