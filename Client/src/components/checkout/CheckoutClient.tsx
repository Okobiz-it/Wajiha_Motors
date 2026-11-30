"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import {
  AlertCircle,
  MapPin,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { useAfterInteractionValidation } from "@/components/ui/useFieldValidation";
import {
  DeliveryZone,
  OrderReceipt,
  OrderReceiptView,
  PaymentMethod,
} from "./OrderReceiptView";
import { CheckoutOrderSummary } from "./CheckoutOrderSummary";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { CustomSelect } from "@/components/ui/CustomSelect";

const DELIVERY_FEES: Record<DeliveryZone, number> = {
  "inside-dhaka": 60,
  "outside-dhaka": 120,
};

const MERCHANT_NUMBERS: Record<PaymentMethod, string> = {
  bkash: "01715-796781",
  nagad: "01715-796781",
};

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

export function CheckoutClient() {
  const {
    cartItems,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useFixTurbo();

  const formRef = useRef<HTMLFormElement>(null);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>("inside-dhaka");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bkash");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [division, setDivision] = useState("ঢাকা");
  const [cityArea, setCityArea] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [walletNumber, setWalletNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useAfterInteractionValidation(formRef, !receipt && cartItems.length > 0);

  const initialSubtotal =
    Math.round(
      cartItems.reduce(
        (sum, { part, quantity }) => sum + Math.max(part.mrp, part.price) * quantity,
        0
      ) * 100
    ) / 100;
  const discountAmount =
    Math.round(
      cartItems.reduce(
        (sum, { part, quantity }) => sum + Math.max(0, part.mrp - part.price) * quantity,
        0
      ) * 100
    ) / 100;
  const perProductDeliveryFee = DELIVERY_FEES[deliveryZone];
  const deliveryFee = cartItems.length * perProductDeliveryFee;
  const grandTotal = Math.round((initialSubtotal - discountAmount + deliveryFee) * 100) / 100;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }

    const orderId = `WM-${Math.floor(100000 + Math.random() * 900000)}`;
    const items = cartItems.map(({ part, quantity }) => ({
      id: part.id,
      name: part.name,
      sku: part.sku,
      category: part.category,
      quantity,
      unitPrice: part.price,
      mrp: part.mrp,
      total: Math.round(part.price * quantity * 100) / 100,
    }));
    const itemsSummary = items
      .map((it) => `${it.name} (x${it.quantity})`)
      .join(", ");

    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: orderId,
          customerName: fullName,
          phone,
          zone: deliveryZone === "inside-dhaka" ? "Inside Dhaka" : "Outside Dhaka",
          division,
          area: cityArea,
          address,
          paymentMethod: paymentMethod === "bkash" ? "bKash" : "Nagad",
          walletNumber,
          trxId: trxId.toUpperCase(),
          itemsSummary,
          items,
          subtotal: initialSubtotal,
          discountAmount,
          deliveryFee,
          total: grandTotal,
        }),
      });
    } catch {
      // ignore offline error
    }

    const confirmedReceipt: OrderReceipt = {
      orderId,
      customerName: fullName,
      phone,
      address: `${address}, ${cityArea}, ${division}`,
      zone: deliveryZone,
      paymentMethod,
      walletNumber,
      trxId: trxId.toUpperCase(),
      subtotal: cartSubtotal,
      deliveryFee,
      total: grandTotal,
    };

    clearCart();
    setReceipt(confirmedReceipt);
    showToast(`অর্ডার ${orderId} সফলভাবে সম্পন্ন হয়েছে!`);
  };

  if (receipt) {
    return <OrderReceiptView receipt={receipt} />;
  }

  return (
    <div className="bg-[#F4F6F9] min-h-[75vh]">
      <PageHeroBanner
        breadcrumb="চেকআউট"
        title="চেকআউট"
        description="আপনার ডেলিভারি ঠিকানা দিন এবং নিরাপদে বিকাশ বা নগদের মাধ্যমে পেমেন্ট সম্পন্ন করুন।"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-[4px] border border-[#E2E8F0] p-12 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-[4px] bg-[#F4F6F9] text-slate-400 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#0B192C]">
              চেকআউটের জন্য কোনো পার্টস নির্বাচিত হয়নি
            </h2>
            <p className="text-sm text-slate-600">
              অর্ডার শুরু করতে আমাদের আসল ব্রেক রোটার, অ্যালয় হুইল, হেডলাইট এবং ফ্লুইড কালেকশন দেখুন।
            </p>
            <Link
              href="/parts"
              className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs tracking-wide"
            >
              অটো পার্টস দেখুন
            </Link>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-6">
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
                      ইমেইল ঠিকানা *
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      required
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
                            <p className="font-heading font-bold text-base text-[#0B192C]">
                              {opt.title}
                            </p>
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

              {/* 3. Payment Method: bKash or Nagad */}
              <section className="bg-white rounded-[4px] border border-[#E2E8F0] p-6 space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
                  <span className="w-7 h-7 rounded-[4px] bg-[#D91E2A] text-white font-heading font-bold text-sm flex items-center justify-center">
                    ৩
                  </span>
                  <h2 className="font-heading text-xl font-extrabold text-[#0B192C]">
                    মোবাইল ব্যাংকিং পেমেন্ট
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      id: "bkash" as const,
                      name: "বিকাশ (bKash)",
                      tagline: "সেন্ড মানি / মার্চেন্ট পে",
                      accent: "border-[#E2136E] bg-[#E2136E]/5",
                      badge: "bg-[#E2136E] text-white",
                    },
                    {
                      id: "nagad" as const,
                      name: "নগদ (Nagad)",
                      tagline: "তাৎক্ষণিক মোবাইল ওয়ালেট পেমেন্ট",
                      accent: "border-[#F6921E] bg-[#F6921E]/5",
                      badge: "bg-[#F6921E] text-white",
                    },
                  ].map((pm) => {
                    const selected = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`text-left p-4 rounded-[4px] border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          selected
                            ? pm.accent
                            : "border-[#E2E8F0] bg-[#F4F6F9] hover:border-slate-300"
                        }`}
                      >
                        <p className="font-bold text-sm text-[#0B192C]">{pm.name} পেমেন্ট</p>
                        <Smartphone className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] border-l-4 border-l-[#0054A6] text-[#062A53] text-xs sm:text-sm space-y-1.5">
                  <p className="font-bold tracking-wide text-[#0054A6]">
                    {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"}-এ পেমেন্ট করার নিয়ম
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    ১. মোট{" "}
                    <strong className="text-[#062A53] tabular-nums">
                      ৳{grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </strong>{" "}
                    পাঠান আমাদের {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} মার্চেন্ট নম্বরে:{" "}
                    <strong className="font-mono text-[#D91E2A]">
                      {MERCHANT_NUMBERS[paymentMethod]}
                    </strong>
                  </p>
                  <p className="text-slate-600">
                    ২. নিচে প্রেরকের মোবাইল নম্বর এবং ট্রানজ্যাকশন আইডি (TrxID) লিখুন।
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="ft-field">
                    <label htmlFor="co-wallet" className="block text-xs font-bold text-slate-600 mb-1">
                      {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} মোবাইল নম্বর *
                    </label>
                    <input
                      id="co-wallet"
                      type="tel"
                      required
                      pattern="01[3-9]\d{8}"
                      value={walletNumber}
                      onChange={(e) => setWalletNumber(e.target.value)}
                      placeholder="017XXXXXXXX"
                      data-error="co-wallet-err"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm font-mono focus:outline-none focus:border-[#0B192C]"
                    />
                    <div id="co-wallet-err" className="ft-error-msg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>সঠিক ১১ ডিজিটের {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} নম্বর দিন।</span>
                    </div>
                  </div>

                  <div className="ft-field">
                    <label htmlFor="co-trx" className="block text-xs font-bold text-slate-600 mb-1">
                      ট্রানজ্যাকশন আইডি (TrxID) *
                    </label>
                    <input
                      id="co-trx"
                      type="text"
                      required
                      minLength={6}
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      placeholder="যেমন: 9K7A2M4P1Q"
                      data-error="co-trx-err"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm font-mono uppercase focus:outline-none focus:border-[#0B192C]"
                    />
                    <div id="co-trx-err" className="ft-error-msg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>সঠিক ট্রানজ্যাকশন আইডি লিখুন (কমপক্ষে ৬ অক্ষরের)।</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="co-notes" className="block text-xs font-bold text-slate-600 mb-1">
                    অতিরিক্ত নোট (ঐচ্ছিক)
                  </label>
                  <textarea
                    id="co-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="গাড়ির মডেল/সাল অথবা কুরিয়ার ডেলিভারি সংক্রান্ত কোনো নির্দেশনা থাকলে লিখুন..."
                    className="w-full px-3.5 py-2 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </section>
            </div>

            {/* Right 5 Columns: Sticky Order Summary */}
            <CheckoutOrderSummary
              cartItems={cartItems}
              initialSubtotal={initialSubtotal}
              discountAmount={discountAmount}
              perProductDeliveryFee={perProductDeliveryFee}
              deliveryFee={deliveryFee}
              grandTotal={grandTotal}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          </form>
        )}
      </div>
    </div>
  );
}
