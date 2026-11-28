"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  XCircle,
} from "lucide-react";
import type { CarPart } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";
import { PartCard } from "@/components/cards/PartCard";

interface PartDetailsClientProps {
  part: CarPart;
  relatedParts: CarPart[];
}

type PartTab = "specs" | "compatibility" | "reviews";

export function PartDetailsClient({ part, relatedParts }: PartDetailsClientProps) {
  const router = useRouter();
  const { addToCart } = useFixTurbo();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<PartTab>("specs");
  const [checkMake, setCheckMake] = useState(part.compatibleMakes[0] || "Toyota");

  const fitsSelectedMake = part.compatibleMakes.includes(checkMake);

  const handleBuyNow = () => {
    addToCart(part, quantity);
    router.push("/checkout");
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-[#0B192C]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <Link href="/parts" className="hover:text-[#0B192C]">
              Buy Parts
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <Link
              href={`/parts?category=${encodeURIComponent(part.category)}`}
              className="hover:text-[#0B192C]"
            >
              {part.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-[#0B192C] font-semibold truncate">{part.name}</span>
          </nav>
        </div>
      </div>

      {/* 2-Column Product View */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Product Image Viewer */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-[#F4F6F9] border border-[#E2E8F0]">
              <Image
                src={part.images[activeImage]}
                alt={part.name}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {part.discountPercent > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#D91E2A] text-white text-xs font-bold uppercase tracking-wider">
                  Save {part.discountPercent}%
                </span>
              )}
            </div>

            {part.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {part.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-4/3 rounded-lg overflow-hidden border-2 cursor-pointer ${
                      idx === activeImage
                        ? "border-[#D91E2A]"
                        : "border-[#E2E8F0] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Title, SKU, Rating, Price, Compatibility Pill, Qty & Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {part.brand} • SKU: <span className="text-[#0B192C] font-mono">{part.sku}</span>
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                    part.inStock
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-[#D91E2A]"
                  }`}
                >
                  {part.inStock ? `In Stock (${part.stockCount} ready)` : "Out of Stock"}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C] leading-tight">
                {part.name}
              </h1>

              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.round(part.rating) ? "fill-current" : "text-slate-200"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#0B192C]">{part.rating.toFixed(1)}</span>
                <span className="text-xs text-slate-500">({part.reviewCount} verified reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 py-3 border-y border-[#E2E8F0] tabular-nums">
              <span className="font-heading text-4xl font-extrabold text-[#D91E2A]">
                ৳{part.price.toFixed(2)}
              </span>
              {part.mrp > part.price && (
                <span className="text-base text-slate-400 line-through">৳{part.mrp.toFixed(2)}</span>
              )}
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{part.shortDescription}</p>

            {/* Vehicle Compatibility Checker Pill */}
            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-[#E2E8F0] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                  Vehicle Compatibility Checker
                </span>
                <select
                  aria-label="Check fitment for vehicle make"
                  value={checkMake}
                  onChange={(e) => setCheckMake(e.target.value)}
                  className="px-2.5 py-1 rounded-md border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0B192C]"
                >
                  {["Toyota", "BMW", "Honda", "Ford", "Mercedes", "Nissan"].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${
                  fitsSelectedMake
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {fitsSelectedMake ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>Guaranteed Fit for {checkMake} ({part.compatibleModels.slice(0, 3).join(", ")})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-amber-600" aria-hidden="true" />
                    <span>Check full model tab before ordering for {checkMake}</span>
                  </>
                )}
              </div>
            </div>

            {/* Quantity Stepper + Add to Cart + Buy Now */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center h-12 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-slate-600 hover:text-[#0B192C] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-[#0B192C] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(part.stockCount || 10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-slate-600 hover:text-[#0B192C] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!part.inStock}
                  onClick={() => addToCart(part, quantity)}
                  className="flex-1 h-12 px-5 rounded-[4px] border-2 border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white disabled:border-slate-300 disabled:text-slate-400 font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
              </div>

              <button
                type="button"
                disabled={!part.inStock}
                onClick={handleBuyNow}
                className="w-full h-12 px-6 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] disabled:bg-slate-300 text-white font-heading font-bold text-sm uppercase tracking-wider shadow-sm cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                Buy Now • Proceed to Checkout
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>Fast Delivery: Inside &amp; Outside Dhaka</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>100% Genuine OEM Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Tabs */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-xs">
            <div role="tablist" aria-label="Part specifications and reviews" className="flex flex-wrap bg-[#0B192C] text-white">
              {[
                { id: "specs" as const, label: "Technical Specifications" },
                { id: "compatibility" as const, label: "Compatibility List" },
                { id: "reviews" as const, label: `Customer Reviews (${part.reviews.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-6 py-4 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer transition-colors ${
                    activeTab === t.id
                      ? "bg-[#D91E2A] text-white"
                      : "text-slate-300 hover:text-white hover:bg-[#142640]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === "specs" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.entries(part.specs).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#F4F6F9] border border-[#E2E8F0]"
                    >
                      <span className="text-xs font-bold uppercase text-slate-500">{k}</span>
                      <span className="text-sm font-semibold text-[#0B192C]">{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "compatibility" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
                      Compatible Makes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {part.compatibleMakes.map((m) => (
                        <span
                          key={m}
                          className="px-3 py-1 rounded-md bg-[#F4F6F9] border border-[#E2E8F0] text-xs font-bold text-[#0B192C]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
                      Compatible Models
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {part.compatibleModels.map((mod) => (
                        <span
                          key={mod}
                          className="px-3 py-1 rounded-md bg-[#F4F6F9] border border-[#E2E8F0] text-xs font-semibold text-[#0B192C]"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
                      Supported Engines
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {part.compatibleEngines.map((eng) => (
                        <span
                          key={eng}
                          className="px-3 py-1 rounded-md bg-[#F4F6F9] border border-[#E2E8F0] text-xs font-semibold text-[#0B192C]"
                        >
                          {eng}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-4">
                  {part.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-xl bg-[#F4F6F9] border border-[#E2E8F0] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#0B192C]">{rev.author}</span>
                          <span className="text-xs text-slate-500">• {rev.vehicle}</span>
                        </div>
                        <span className="text-xs text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <p className="text-sm text-slate-700">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Parts */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D91E2A]">
              Complete Your Upgrade
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-[#0B192C]">
              Related Auto Parts
            </h2>
          </div>
          <Link href="/parts" className="text-sm font-bold text-[#0B192C] hover:text-[#D91E2A]">
            Shop All Parts →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedParts.slice(0, 3).map((rel) => (
            <PartCard key={rel.id} part={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
