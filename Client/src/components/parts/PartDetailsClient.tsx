"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { CarPart } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";
import { PartCard } from "@/components/cards/PartCard";

interface PartDetailsClientProps {
  part: CarPart;
  relatedParts: CarPart[];
  basePath?: string;
  sectionLabel?: string;
}

export function PartDetailsClient({
  part,
  relatedParts,
  basePath = "/parts",
  sectionLabel = "পার্টস কিনুন",
}: PartDetailsClientProps) {
  const router = useRouter();
  const { addToCart } = useFixTurbo();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const prevImage = () =>
    setActiveImage((i) => (i === 0 ? part.images.length - 1 : i - 1));
  const nextImage = () =>
    setActiveImage((i) => (i === part.images.length - 1 ? 0 : i + 1));

  const handleBuyNow = () => {
    addToCart(part, quantity);
    router.push("/checkout");
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb & Back Link */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3 space-y-2">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0054A6]">
            হোম
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href={basePath} className="hover:text-[#0054A6]">
            {sectionLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#062A53] font-semibold truncate">{part.name}</span>
        </nav>

        <Link
          href={basePath}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ফিরে যান</span>
        </Link>
      </div>

      {/* Main Image on Top + Preview Thumbnails on Bottom */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-8"
      >
        <div className="rounded-[4px] border border-[#DCE3EC] bg-white p-4 sm:p-6 shadow-xs space-y-4">
          <div className="relative aspect-[16/8] sm:aspect-[21/9] rounded-[4px] overflow-hidden bg-[#F5F7FA] border border-[#DCE3EC]">
            <div
              className="flex h-full w-full transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeImage * 100}%)` }}
            >
              {part.images.map((img, idx) => (
                <div key={img + idx} className="relative h-full w-full shrink-0">
                  <Image
                    src={img}
                    alt={`${part.name} ছবি ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {part.discountPercent > 0 && (
              <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-[4px] bg-[#D91E2A] text-white text-xs font-bold tracking-wide shadow-sm">
                -{part.discountPercent}% ছাড়
              </span>
            )}

            {part.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="আগের ছবি"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#062A53]/80 hover:bg-[#0054A6] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="পরের ছবি"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#062A53]/80 hover:bg-[#0054A6] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {part.images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {part.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`ছবি ${idx + 1} দেখুন`}
                  className={`relative aspect-[16/10] rounded-[4px] overflow-hidden border-2 bg-[#F5F7FA] cursor-pointer transition-all ${
                    idx === activeImage
                      ? "border-[#0054A6]"
                      : "border-[#DCE3EC] opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="160px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* Description, Compatibility, Specifications & Bottom Pricing / Buy Now */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide">
            <span className="text-[#0054A6]">{part.brand}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">{part.category}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
            {part.name}
          </h1>
          {(part.subtitle || part.shortDescription) && (
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              {part.subtitle || part.shortDescription}
            </p>
          )}
        </div>

        {/* Specifications Table (2-column split) */}
        {(() => {
          const specEntries = Object.entries(part.specs);
          const shouldSplit = specEntries.length > 4;
          const mid = Math.ceil(specEntries.length / 2);
          const columns = shouldSplit
            ? [specEntries.slice(0, mid), specEntries.slice(mid)]
            : [specEntries];

          return (
            <div className="space-y-3">
              <h2 className="font-heading text-lg font-extrabold text-[#0054A6]">
                বিস্তারিত স্পেসিফিকেশন
              </h2>
              <div className={shouldSplit ? "grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-6" : ""}>
                {columns.map((colEntries, colIdx) => (
                  <div
                    key={colIdx}
                    className={`border border-[#DCE3EC] overflow-hidden ${
                      shouldSplit
                        ? colIdx === 0
                          ? "rounded-t-[4px] lg:rounded-[4px] border-b-0 lg:border-b"
                          : "rounded-b-[4px] lg:rounded-[4px]"
                        : "rounded-[4px]"
                    }`}
                  >
                    <table className="w-full text-sm text-left border-collapse">
                      <tbody>
                        {colEntries.map(([key, val], idx) => (
                          <tr key={key} className={idx % 2 === 0 ? "bg-[#F5F7FA]" : "bg-white"}>
                            <th className="py-3 px-4 font-bold text-[#062A53] w-2/5 border-b border-[#DCE3EC]">
                              {key}
                            </th>
                            <td className="py-3 px-4 text-slate-700 border-b border-[#DCE3EC]">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Features & Compatibility */}
        <div className="space-y-3">
          <h2 className="font-heading text-lg font-extrabold text-[#0054A6] underline underline-offset-4">
            বৈশিষ্ট্য ও ফিটমেন্ট তথ্য
          </h2>
          {part.richContent && part.richContent.trim().length > 0 ? (
            <div
              className="text-sm text-slate-700 leading-relaxed space-y-2 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#062A53] [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1.5 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1.5 [&_a]:text-[#0054A6] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: part.richContent }}
            />
          ) : (
            <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 leading-relaxed">
              {part.brand && <li>শতভাগ আসল ও কারখানা-পরীক্ষিত {part.brand} ব্র্যান্ডের পণ্য।</li>}
              {part.compatibleMakes.length > 0 && (
                <li>মানানসই ব্র্যান্ড: {part.compatibleMakes.join(", ")}।</li>
              )}
              {part.compatibleModels.length > 0 && (
                <li>উপযোগী মডেলসমূহ: {part.compatibleModels.join(", ")}।</li>
              )}
              {part.compatibleEngines.length > 0 && (
                <li>উপযোগী ইঞ্জিন: {part.compatibleEngines.join(", ")}।</li>
              )}
              <li>ওয়াজিহা মোটরস-এর অরিজিনাল পণ্যের নিশ্চয়তা ও রিপ্লেসমেন্ট গ্যারান্টি।</li>
            </ol>
          )}
        </div>

        {/* Very Bottom: Pricing & Buy Now Bar */}
        <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="font-heading text-4xl font-extrabold text-[#D91E2A]">
                ৳{part.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              {part.mrp > part.price && (
                <span className="text-sm text-slate-400 line-through">
                  ৳{part.mrp.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#0054A6]" aria-hidden="true" />
                ঢাকা ও সারাদেশে হোম ডেলিভারি
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0054A6]" aria-hidden="true" />
                ১০০% জেনুইন ওএম পণ্য
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center h-11 rounded-[4px] border border-[#DCE3EC] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="পরিমাণ কমান"
                className="w-10 h-full flex items-center justify-center text-slate-600 hover:text-[#062A53] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-10 text-center font-bold text-sm text-[#062A53] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(part.stockCount || 10, q + 1))}
                aria-label="পরিমাণ বাড়ান"
                className="w-10 h-full flex items-center justify-center text-slate-600 hover:text-[#062A53] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              disabled={!part.inStock}
              onClick={() => addToCart(part, quantity)}
              className="h-11 px-5 rounded-[4px] border-2 border-[#0054A6] text-[#0054A6] hover:bg-[#0054A6] hover:text-white disabled:border-slate-300 disabled:text-slate-400 font-heading font-bold text-xs tracking-wide inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>কার্টে যোগ করুন</span>
            </button>

            <button
              type="button"
              disabled={!part.inStock}
              onClick={handleBuyNow}
              className="h-11 px-6 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] disabled:bg-slate-300 text-white font-heading font-bold text-sm tracking-wide shadow-xs cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              এখনই কিনুন
            </button>
          </div>
        </div>
      </section>

      {/* Related Parts */}
      <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#062A53]">
                সংশ্লিষ্ট অটো পার্টস
              </h2>
              <div className="w-28 h-1 bg-[#D91E2A] mt-1.5" />
            </div>
            <Link href={basePath} className="text-sm font-bold text-[#0054A6] hover:text-[#D91E2A]">
              সবগুলো দেখুন →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedParts.slice(0, 3).map((rel) => (
              <PartCard key={rel.id} part={rel} basePath={basePath} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
