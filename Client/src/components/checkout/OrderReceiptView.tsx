"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export type DeliveryZone = "inside-dhaka" | "outside-dhaka";
export type PaymentMethod = "bkash" | "nagad";

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  zone: DeliveryZone;
  paymentMethod: PaymentMethod;
  walletNumber: string;
  trxId: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function OrderReceiptView({ receipt }: { receipt: OrderReceipt }) {
  return (
    <div className="bg-[#F4F6F9] py-14">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[4px] border border-[#E2E8F0] shadow-lg overflow-hidden">
          <div className="bg-[#0B192C] text-white px-6 py-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-[4px] bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold tracking-wider text-[#D91E2A]">
              পেমেন্ট যাচাই প্রক্রিয়াধীন
            </p>
            <h1 className="font-heading text-3xl font-extrabold">
              অর্ডার নিশ্চিত হয়েছে: {receipt.orderId}
            </h1>
            <p className="text-sm text-slate-300">
              ধন্যবাদ, {receipt.customerName}। আপনার জেনুইন অটো পার্টসের অর্ডারটি প্রস্তুত করা হচ্ছে।
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]">
              <div>
                <p className="text-[11px] font-bold text-slate-500">ক্রেতা ও মোবাইল</p>
                <p className="font-semibold text-[#0B192C] mt-0.5">{receipt.customerName}</p>
                <p className="text-slate-600">{receipt.phone}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500">ডেলিভারি এলাকা</p>
                <p className="font-semibold text-[#0B192C] mt-0.5">
                  {receipt.zone === "inside-dhaka" ? "ঢাকার ভেতরে" : "ঢাকার বাইরে"}
                </p>
                <p className="text-slate-600">{receipt.address}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500">পেমেন্ট মাধ্যম</p>
                <p className="font-bold text-[#D91E2A] mt-0.5">
                  {receipt.paymentMethod === "bkash" ? "বিকাশ (bKash)" : "নগদ (Nagad)"}
                </p>
                <p className="text-slate-600">প্রেরকের নম্বর: {receipt.walletNumber}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500">ট্রানজ্যাকশন আইডি (TrxID)</p>
                <p className="font-mono font-bold text-[#0B192C] mt-0.5">{receipt.trxId}</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#E2E8F0] pt-4 tabular-nums">
              <div className="flex justify-between text-slate-600">
                <span>পণ্যের মূল্য</span>
                <span className="font-semibold text-[#0B192C]">
                  ৳{receipt.subtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ডেলিভারি চার্জ</span>
                <span className="font-semibold text-[#0B192C]">৳{receipt.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#0B192C] pt-2 border-t border-[#E2E8F0]">
                <span>সর্বমোট পরিশোধ</span>
                <span className="text-[#D91E2A]">
                  ৳{receipt.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Link
                href="/parts"
                className="py-3 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs tracking-wide text-center transition-colors"
              >
                আরও পার্টস দেখুন
              </Link>
              <Link
                href="/"
                className="py-3 px-4 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs tracking-wide text-center transition-colors"
              >
                হোম পেজে ফিরে যান
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
