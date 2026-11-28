"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
} from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";
import { useAfterInteractionValidation } from "@/components/ui/useFieldValidation";

type DeliveryZone = "inside-dhaka" | "outside-dhaka";
type PaymentMethod = "bkash" | "nagad";

const DELIVERY_FEES: Record<DeliveryZone, number> = {
  "inside-dhaka": 60,
  "outside-dhaka": 120,
};

const MERCHANT_NUMBERS: Record<PaymentMethod, string> = {
  bkash: "01711-000000",
  nagad: "01811-000000",
};

interface OrderReceipt {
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
  const [cityArea, setCityArea] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [walletNumber, setWalletNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useAfterInteractionValidation(formRef, !receipt && cartItems.length > 0);

  const deliveryFee = DELIVERY_FEES[deliveryZone];
  const grandTotal = cartSubtotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }

    const orderId = `FT-${Math.floor(100000 + Math.random() * 900000)}`;
    const confirmedReceipt: OrderReceipt = {
      orderId,
      customerName: fullName,
      phone,
      address: `${address}, ${cityArea}`,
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
    showToast(`Order ${orderId} placed successfully via ${paymentMethod.toUpperCase()}!`);
  };

  if (receipt) {
    return (
      <div className="bg-[#F4F6F9] py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-[4px] border border-[#E2E8F0] shadow-lg overflow-hidden">
            <div className="bg-[#0B192C] text-white px-6 py-8 text-center space-y-3">
              <div className="w-16 h-16 rounded-[4px] bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D91E2A]">
                Payment Verification Queued
              </p>
              <h1 className="font-heading text-3xl font-extrabold uppercase">
                Order Confirmed: {receipt.orderId}
              </h1>
              <p className="text-sm text-slate-300">
                Thank you, {receipt.customerName}. Your genuine auto parts order is being prepared.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]">
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-500">Customer &amp; Phone</p>
                  <p className="font-semibold text-[#0B192C] mt-0.5">{receipt.customerName}</p>
                  <p className="text-slate-600">{receipt.phone}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-500">Delivery Zone</p>
                  <p className="font-semibold text-[#0B192C] mt-0.5">
                    {receipt.zone === "inside-dhaka" ? "Inside Dhaka" : "Outside Dhaka"}
                  </p>
                  <p className="text-slate-600">{receipt.address}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-500">Payment Method</p>
                  <p className="font-bold uppercase text-[#D91E2A] mt-0.5">
                    {receipt.paymentMethod === "bkash" ? "bKash" : "Nagad"}
                  </p>
                  <p className="text-slate-600">Sender: {receipt.walletNumber}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-500">Transaction ID (TrxID)</p>
                  <p className="font-mono font-bold text-[#0B192C] mt-0.5">{receipt.trxId}</p>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#E2E8F0] pt-4 tabular-nums">
                <div className="flex justify-between text-slate-600">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-[#0B192C]">
                    ৳{receipt.subtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Charge</span>
                  <span className="font-semibold text-[#0B192C]">৳{receipt.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold text-[#0B192C] pt-2 border-t border-[#E2E8F0]">
                  <span>Total Paid</span>
                  <span className="text-[#D91E2A]">
                    ৳{receipt.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Link
                  href="/parts"
                  className="py-3 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Continue Shopping Parts
                </Link>
                <Link
                  href="/"
                  className="py-3 px-4 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6F9] min-h-[75vh]">
      {/* Header Banner */}
      <section className="bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-2">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <Link href="/parts" className="hover:text-white">
              Buy Parts
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">Checkout</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase">
            Parts Checkout
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Complete your delivery details and pay securely via bKash or Nagad.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-[4px] border border-[#E2E8F0] p-12 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-[4px] bg-[#F4F6F9] text-slate-400 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold uppercase text-[#0B192C]">
              No Parts Selected for Checkout
            </h2>
            <p className="text-sm text-slate-600">
              Browse our OEM brake rotors, alloy wheels, LED headlights, and fluids to start your order.
            </p>
            <Link
              href="/parts"
              className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider"
            >
              Browse Car Parts
            </Link>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 Columns: Customer, Delivery & bKash/Nagad Payment */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Customer Details */}
              <section className="bg-white rounded-[4px] border border-[#E2E8F0] p-6 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
                  <span className="w-7 h-7 rounded-[4px] bg-[#D91E2A] text-white font-heading font-bold text-sm flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                    Customer &amp; Contact Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="ft-field">
                    <label htmlFor="co-name" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Mahmudul Hasan"
                      data-error="co-name-err"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                    />
                    <div id="co-name-err" className="ft-error-msg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Please enter your full name.</span>
                    </div>
                  </div>

                  <div className="ft-field">
                    <label htmlFor="co-phone" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Mobile Number *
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
                      <span>Enter a valid 11-digit BD mobile (e.g. 01712345678).</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="ft-field">
                    <label htmlFor="co-email" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Email Address *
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
                      <span>Enter a valid email address.</span>
                    </div>
                  </div>

                  <div className="ft-field">
                    <label htmlFor="co-area" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Area / District *
                    </label>
                    <input
                      id="co-area"
                      type="text"
                      required
                      value={cityArea}
                      onChange={(e) => setCityArea(e.target.value)}
                      placeholder={deliveryZone === "inside-dhaka" ? "e.g. Dhanmondi, Banani" : "e.g. Chattogram, Sylhet"}
                      data-error="co-area-err"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                    />
                    <div id="co-area-err" className="ft-error-msg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Enter your delivery area or district.</span>
                    </div>
                  </div>
                </div>

                <div className="ft-field">
                  <label htmlFor="co-address" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Full Delivery Address *
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    required
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House #, Road #, Block / Sector..."
                    data-error="co-address-err"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                  <div id="co-address-err" className="ft-error-msg">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Enter your full street address.</span>
                  </div>
                </div>
              </section>

              {/* 2. Delivery Zone (Inside Dhaka vs Outside Dhaka) */}
              <section className="bg-white rounded-[4px] border border-[#E2E8F0] p-6 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0]">
                  <span className="w-7 h-7 rounded-[4px] bg-[#D91E2A] text-white font-heading font-bold text-sm flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                    Delivery Location
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      id: "inside-dhaka" as const,
                      title: "Inside Dhaka",
                      subtitle: "Same-day / 24h express courier",
                      fee: 60,
                    },
                    {
                      id: "outside-dhaka" as const,
                      title: "Outside Dhaka",
                      subtitle: "2–4 days nationwide courier",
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
                            <p className="font-heading font-bold text-base uppercase text-[#0B192C]">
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
                    3
                  </span>
                  <h2 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                    Mobile Banking Payment
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      id: "bkash" as const,
                      name: "bKash",
                      tagline: "Send Money / Merchant Pay",
                      accent: "border-[#E2136E] bg-[#E2136E]/5",
                      badge: "bg-[#E2136E] text-white",
                    },
                    {
                      id: "nagad" as const,
                      name: "Nagad",
                      tagline: "Instant Mobile Wallet Pay",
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
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded-[4px] font-heading font-extrabold text-xs uppercase ${pm.badge}`}>
                            {pm.name}
                          </span>
                          <div>
                            <p className="font-bold text-sm text-[#0B192C]">{pm.name} Payment</p>
                            <p className="text-xs text-slate-500">{pm.tagline}</p>
                          </div>
                        </div>
                        <Smartphone className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                {/* Instructions Box */}
                <div className="p-4 rounded-[4px] bg-[#0B192C] text-white text-xs sm:text-sm space-y-1.5">
                  <p className="font-bold uppercase tracking-wider text-[#D91E2A]">
                    How to pay via {paymentMethod === "bkash" ? "bKash" : "Nagad"}
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    1. Send{" "}
                    <strong className="text-white tabular-nums">
                      ৳{grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </strong>{" "}
                    to our {paymentMethod === "bkash" ? "bKash" : "Nagad"} Merchant Number:{" "}
                    <strong className="font-mono text-white">
                      {MERCHANT_NUMBERS[paymentMethod]}
                    </strong>
                  </p>
                  <p className="text-slate-300">
                    2. Enter the sender mobile number and Transaction ID (TrxID) below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="ft-field">
                    <label htmlFor="co-wallet" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      {paymentMethod === "bkash" ? "bKash" : "Nagad"} Mobile Number *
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
                      <span>Enter a valid 11-digit {paymentMethod === "bkash" ? "bKash" : "Nagad"} number.</span>
                    </div>
                  </div>

                  <div className="ft-field">
                    <label htmlFor="co-trx" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Transaction ID (TrxID) *
                    </label>
                    <input
                      id="co-trx"
                      type="text"
                      required
                      minLength={6}
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      placeholder="e.g. 9K7A2M4P1Q"
                      data-error="co-trx-err"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm font-mono uppercase focus:outline-none focus:border-[#0B192C]"
                    />
                    <div id="co-trx-err" className="ft-error-msg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Enter a valid Transaction ID (at least 6 characters).</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="co-notes" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="co-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Vehicle model/year or courier delivery instructions..."
                    className="w-full px-3.5 py-2 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </section>
            </div>

            {/* Right 5 Columns: Sticky Order Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-white rounded-[4px] border border-[#E2E8F0] shadow-sm overflow-hidden">
                <div className="bg-[#0B192C] text-white px-6 py-4 flex items-center justify-between">
                  <h2 className="font-heading text-xl font-extrabold uppercase">Order Summary</h2>
                  <span className="text-xs font-bold uppercase text-[#D91E2A]">
                    {cartItems.reduce((s, i) => s + i.quantity, 0)} Items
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
                        <p className="text-xs text-slate-500">SKU: {part.sku}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(part.id, quantity - 1)}
                              aria-label={`Decrease quantity of ${part.name}`}
                              className="p-1 text-slate-600 hover:text-[#0B192C] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <span className="px-2 text-xs font-bold">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(part.id, quantity + 1)}
                              aria-label={`Increase quantity of ${part.name}`}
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
                              aria-label={`Remove ${part.name}`}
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
                    <span>Parts Subtotal</span>
                    <span className="font-semibold text-[#0B192C]">
                      ৳{cartSubtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                      <span>
                        Delivery ({deliveryZone === "inside-dhaka" ? "Inside Dhaka" : "Outside Dhaka"})
                      </span>
                    </span>
                    <span className="font-semibold text-[#0B192C]">৳{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-extrabold text-[#0B192C] pt-3 border-t border-[#E2E8F0]">
                    <span>Total Payable</span>
                    <span className="text-[#D91E2A] font-heading text-2xl">
                      ৳{grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 mt-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-md transition-colors cursor-pointer"
                  >
                    Confirm &amp; Place Order
                  </button>

                  <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Verified OEM parts • Instant bKash &amp; Nagad verification</span>
                  </p>
                </div>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
