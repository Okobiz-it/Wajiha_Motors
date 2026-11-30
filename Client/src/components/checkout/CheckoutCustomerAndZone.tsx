"use client";

import { AlertCircle, MapPin } from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import type { DeliveryZone } from "./OrderReceiptView";

const BANGLADESH_DIVISIONS = [
  "ঢাকা",
  "চট্টগ্রাম",
  "রাজশাহী",
  "খুলনা",
  "বরিশাল",
  "সিলেট",
  "রংপুর",
  "ময়মনসিংহ",
];

interface CheckoutCustomerAndZoneProps {
  fullName: string;
  setFullName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  division: string;
  setDivision: (v: string) => void;
  cityArea: string;
  setCityArea: (v: string) => void;
  address: string;
  setAddress: (v: string) => void;
  deliveryZone: DeliveryZone;
  setDeliveryZone: (z: DeliveryZone) => void;
}

export function CheckoutCustomerAndZone({
  fullName,
  setFullName,
  phone,
  setPhone,
  email,
  setEmail,
  division,
  setDivision,
  cityArea,
  setCityArea,
  address,
  setAddress,
  deliveryZone,
  setDeliveryZone,
}: CheckoutCustomerAndZoneProps) {
  return (
    <>
      {/* 1. Customer Details */}
      <section className="bg-white rounded-[4px] border border-[#E2E8F0] p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="w-7 h-7 rounded-[4px] bg-[#D91E2A] text-white font-heading font-bold text-sm flex items-center justify-center">
            ১
          </span>
          <h2 className="font-heading text-xl font-extrabold text-[#0B192C]">
            ক্রেতা ও যোগাযোগের তথ্য
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="ft-field">
            <label htmlFor="co-name" className="block text-xs font-bold text-slate-600 mb-1">
              পূর্ণ নাম *
            </label>
            <input
              id="co-name"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="মাহমুদুল হাসান"
              data-error="co-name-err"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
            />
            <div id="co-name-err" className="ft-error-msg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।</span>
            </div>
          </div>

          <div className="ft-field">
            <label htmlFor="co-phone" className="block text-xs font-bold text-slate-600 mb-1">
              মোবাইল নম্বর *
            </label>
            <input
              id="co-phone"
              type="tel"
              required
              pattern="01[3-9]\d{8}"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01712345678"
              data-error="co-phone-err"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
            />
            <div id="co-phone-err" className="ft-error-msg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)।</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="ft-field">
            <label htmlFor="co-email" className="block text-xs font-bold text-slate-600 mb-1">
              ইমেইল ঠিকানা (ঐচ্ছিক)
            </label>
            <input
              id="co-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="driver@example.com"
              data-error="co-email-err"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
            />
            <div id="co-email-err" className="ft-error-msg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>সঠিক ইমেইল ঠিকানা দিন।</span>
            </div>
          </div>

          <div className="ft-field">
            <label htmlFor="co-division" className="block text-xs font-bold text-slate-600 mb-1">
              বিভাগ *
            </label>
            <CustomSelect
              id="co-division"
              required
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#0B192C]"
            >
              {BANGLADESH_DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </CustomSelect>
          </div>

          <div className="ft-field">
            <label htmlFor="co-area" className="block text-xs font-bold text-slate-600 mb-1">
              জেলা / এলাকা *
            </label>
            <input
              id="co-area"
              type="text"
              required
              value={cityArea}
              onChange={(e) => setCityArea(e.target.value)}
              placeholder={deliveryZone === "inside-dhaka" ? "যেমন: ধানমন্ডি, বনানী" : "যেমন: চট্টগ্রাম, সিলেট"}
              data-error="co-area-err"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
            />
            <div id="co-area-err" className="ft-error-msg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>ডেলিভারি এলাকা বা জেলার নাম লিখুন।</span>
            </div>
          </div>

          <div className="ft-field">
            <label htmlFor="co-address" className="block text-xs font-bold text-slate-600 mb-1">
              বিস্তারিত ডেলিভারি ঠিকানা *
            </label>
            <input
              id="co-address"
              type="text"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="বাসা নং, রোড নং, ব্লক / সেক্টর..."
              data-error="co-address-err"
              className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
            />
            <div id="co-address-err" className="ft-error-msg">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>সম্পূর্ণ ঠিকানা লিখুন।</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Delivery Zone */}
      <section className="bg-white rounded-[4px] border border-[#E2E8F0] p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="w-7 h-7 rounded-[4px] bg-[#D91E2A] text-white font-heading font-bold text-sm flex items-center justify-center">
            ২
          </span>
          <h2 className="font-heading text-xl font-extrabold text-[#0B192C]">
            ডেলিভারি এলাকা নির্বাচন
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              id: "inside-dhaka" as const,
              title: "ঢাকার ভেতরে",
              subtitle: "একই দিনে / ২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি",
              fee: 60,
            },
            {
              id: "outside-dhaka" as const,
              title: "ঢাকার বাইরে",
              subtitle: "২–৪ দিনে সারাদেশে কুরিয়ার ডেলিভারি",
              fee: 120,
            },
          ].map((opt) => {
            const selected = deliveryZone === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDeliveryZone(opt.id)}
                className={`text-left p-4 rounded-[4px] border-2 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  selected
                    ? "border-[#D91E2A] bg-red-50/40"
                    : "border-[#E2E8F0] bg-[#F4F6F9] hover:border-slate-300"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      selected ? "text-[#D91E2A]" : "text-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading font-bold text-base text-[#0B192C]">{opt.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.subtitle}</p>
                  </div>
                </div>
                <span className="font-heading font-extrabold text-lg text-[#D91E2A] tabular-nums">
                  ৳{opt.fee}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
