"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";

const PAGE_SIZE = 21;

export function GalleryClient() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalPages = Math.max(1, Math.ceil(GALLERY_ITEMS.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginatedItems = GALLERY_ITEMS.slice(startIdx, startIdx + PAGE_SIZE);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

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

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <div className="bg-white">
      <PageHeroBanner
        breadcrumb="গ্যালারি"
        eyebrow="শোরুম ও সার্ভিস কমপ্লেক্স"
        title="ওয়াজিহা মোটরস গ্যালারি"
        description="আমাদের শোরুম, আধুনিক সার্ভিস বে, জেনুইন অটো পার্টস এবং গ্রাহকদের গাড়ি ডেলিভারির কিছু মুহূর্ত।"
      />

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedItems.map((item, idx) => {
            const globalIndex = startIdx + idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(globalIndex)}
                aria-label={`${item.title} — পূর্ণ পর্দায় দেখুন`}
                className="group relative aspect-[16/10] w-full rounded-[4px] overflow-hidden border border-[#DCE3EC] hover:border-[#0054A6] bg-[#F5F7FA] shadow-xs hover:shadow-md transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0054A6]"
              >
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
              </button>
            );
          })}
        </div>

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

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#062A53]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-white z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="px-3 py-1 rounded-[4px] bg-white/10 border border-white/15 text-xs font-bold tabular-nums">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="পূর্ণ পর্দা বন্ধ করুন"
                className="w-10 h-10 rounded-[4px] bg-white/10 hover:bg-[#D91E2A] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Image + Prev/Next Controls */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="আগের ছবি"
                className="absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-[4px] bg-[#062A53]/80 hover:bg-[#D91E2A] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full max-w-5xl max-h-[75vh]"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="পরের ছবি"
                className="absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-[4px] bg-[#062A53]/80 hover:bg-[#D91E2A] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Title */}
            <div
              className="text-center z-10 pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-heading text-base sm:text-xl font-bold text-white">
                {activeItem.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
