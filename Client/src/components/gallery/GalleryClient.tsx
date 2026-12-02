"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "@/data/types";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";

const PAGE_SIZE = 21;

function truncateTitle(text: string, maxLen = 46): string {
  const clean = (text || "").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trimEnd()}...`;
}

export function GalleryClient({ items = [] }: { items?: GalleryItem[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginatedItems = items.slice(startIdx, startIdx + PAGE_SIZE);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || items.length === 0 ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || items.length === 0 ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div className="bg-white">
      <PageHeroBanner
        breadcrumb="গ্যালারি"
        eyebrow="শোরুম ও সার্ভিস কমপ্লেক্স"
        title="ওয়াজিহা মোটরস গ্যালারি"
        description="আমাদের শোরুম, আধুনিক সার্ভিস বে, জেনুইন অটো পার্টস এবং গ্রাহকদের গাড়ি ডেলিভারির কিছু মুহূর্ত।"
      />

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {items.length === 0 ? (
          <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-12 text-center text-sm text-slate-600">
            গ্যালারিতে এখনো কোনো ছবি যুক্ত করা হয়নি।
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedItems.map((item, idx) => {
              const globalIndex = startIdx + idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(globalIndex)}
                  aria-label={`${item.title} — বিস্তারিত দেখুন`}
                  className="group flex flex-col w-full rounded-[4px] overflow-hidden border border-[#DCE3EC] hover:border-[#0054A6] bg-white shadow-xs hover:shadow-md transition-all cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0054A6]"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F5F7FA] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#062A53]/0 group-hover:bg-[#062A53]/25 transition-colors duration-300 flex items-center justify-center"
                    >
                      <span className="w-11 h-11 rounded-[4px] bg-white/95 text-[#0054A6] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-md">
                        <Maximize2 className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#DCE3EC] bg-white w-full">
                    <p
                      title={item.title}
                      className="font-heading text-sm font-bold text-[#062A53] group-hover:text-[#0054A6] truncate transition-colors"
                    >
                      {truncateTitle(item.title)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="গ্যালারি পেজিনেশন"
            className="flex items-center justify-center gap-2 pt-8 mt-8 border-t border-[#DCE3EC]"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>আগের পাতা</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={safePage === page ? "page" : undefined}
                className={`w-9 h-9 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
                  safePage === page
                    ? "bg-[#0054A6] text-white"
                    : "border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
            >
              <span>পরের পাতা</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>

      {/* Split Lightbox Modal: Image on Left, Title & Description on Right */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#062A53]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white rounded-[4px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            >
              {/* Left Side: Image + Prev/Next */}
              <div className="lg:col-span-7 relative bg-[#0B192C] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain bg-[#0B192C]"
                  priority
                />
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="আগের ছবি"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#062A53]/85 hover:bg-[#D91E2A] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="পরের ছবি"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#062A53]/85 hover:bg-[#D91E2A] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Right Side: Title & Description */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE3EC]">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-[#0054A6] text-xs font-bold tabular-nums">
                      ছবি {activeIndex + 1} / {items.length}
                    </span>
                    <button
                      type="button"
                      onClick={closeLightbox}
                      aria-label="বন্ধ করুন"
                      className="w-9 h-9 rounded-[4px] bg-[#F5F7FA] hover:bg-[#D91E2A] text-[#062A53] hover:text-white border border-[#DCE3EC] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#062A53] leading-snug">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {activeItem.description ||
                      "ওয়াজিহা মোটরস-এর শোরুম, আধুনিক সার্ভিস বে এবং অটোমোবাইল সেবার একটি অংশ।"}
                  </p>
                </div>

                {items.length > 1 && (
                  <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-[#DCE3EC]">
                    <button
                      type="button"
                      onClick={showPrev}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] text-xs font-bold text-[#062A53] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      আগের ছবি
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-xs font-bold text-white cursor-pointer"
                    >
                      পরের ছবি
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
