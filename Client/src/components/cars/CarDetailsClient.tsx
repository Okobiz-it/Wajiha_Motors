"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck,
  ChevronRight,
  FileDown,
  FileText,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import type { Car } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";
import { CarCard } from "@/components/cards/CarCard";
import { MediaGalleryShowcase } from "@/components/shared/MediaGalleryShowcase";
import { CarDetailsPrintDocument } from "@/components/cars/CarDetailsPrintDocument";

interface CarDetailsClientProps {
  car: Car;
  relatedCars: Car[];
}

export function CarDetailsClient({ car, relatedCars }: CarDetailsClientProps) {
  const { openBookingModal } = useFixTurbo();

  useEffect(() => {
    const cleanup = () => document.body.classList.remove("wm-car-pdf-printing");
    window.addEventListener("afterprint", cleanup);
    return () => {
      window.removeEventListener("afterprint", cleanup);
      cleanup();
    };
  }, []);

  const handleDownloadPdf = () => {
    document.body.classList.add("wm-car-pdf-printing");
    requestAnimationFrame(() => window.print());
  };

  const conditionLabel = car.condition === "New" ? "নতুন" : "রিকন্ডিশনড";
  const isCommercial =
    (car.usageType || "").toLowerCase().includes("commercial") || car.vehicleType === "Truck";
  const baseSpecs: Record<string, string> = {
    "ব্র্যান্ড": car.make,
    "অবস্থা": conditionLabel,
    "বডি টাইপ": car.vehicleType,
  };
  if (isCommercial) {
    if (car.payload) baseSpecs["পেলোড (Payload)"] = car.payload;
    if (car.bodyLength) baseSpecs["বডি লেংথ (Body Length)"] = car.bodyLength;
    if (car.torque) baseSpecs["টর্ক (Torque)"] = car.torque;
    if (car.tireSize) baseSpecs["টায়ার সাইজ (Tire Size)"] = car.tireSize;
  } else {
    baseSpecs["মাইলেজ"] = `${car.mileage.toLocaleString()} মাইলেজ`;
    baseSpecs["ট্রান্সমিশন"] = car.transmission;
    baseSpecs["জ্বালানির ধরন"] = car.fuelType;
    if (car.seatCount) baseSpecs["আসন সংখ্যা"] = car.seatCount;
  }
  const specEntries = Object.entries({
    ...baseSpecs,
    ...car.specs,
  });
  const shouldSplit = specEntries.length > 8;
  const mid = Math.ceil(specEntries.length / 2);
  const columns = shouldSplit
    ? [specEntries.slice(0, mid), specEntries.slice(mid)]
    : [specEntries];

  return (
    <div className="bg-white">
      {/* Breadcrumb & Back Link */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3 space-y-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0054A6]">
            হোম
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href="/cars" className="hover:text-[#0054A6]">
            গাড়ি কিনুন
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#062A53] font-semibold truncate">
            {car.name}
          </span>
        </nav>

        <Link
          href="/cars"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ফিরে যান</span>
        </Link>
      </div>

      {/* Vehicle Showcase Slider */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-8"
      >
        <MediaGalleryShowcase
          images={car.images}
          youtubeVideos={car.youtubeVideos}
          galleryOrder={car.galleryOrder}
          title={car.name}
          topLeftBadge={
            <span
              className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-[4px] text-xs font-bold tracking-wide shadow-sm ${
                car.condition === "New" ? "bg-[#D91E2A] text-white" : "bg-[#0054A6] text-white"
              }`}
            >
              {conditionLabel}
            </span>
          }
        />
      </motion.section>

      {/* Title + Specifications Table + Terms + Inquiry CTA */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
              {car.name}
            </h1>
            {car.description && (
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
                {car.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="h-10 px-4 rounded-[4px] border border-[#0054A6] bg-white hover:bg-[#0054A6] text-[#0054A6] hover:text-white font-heading font-bold text-xs tracking-wide inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Download Description</span>
            </button>
            {car.brochureUrl && (
              <a
                href={`/api/brochure?url=${encodeURIComponent(car.brochureUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-[4px] bg-[#062A53] hover:bg-[#0054A6] text-white font-heading font-bold text-xs tracking-wide inline-flex items-center gap-2 transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download Brochure</span>
              </a>
            )}
          </div>
        </div>

        {/* Full Specifications Table (2-column split when > 8 rows) */}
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

        {/* Terms & Conditions / Admin Rich Content + Inquiry / Call CTA */}
        <div className="pt-4 border-t border-[#DCE3EC] space-y-5">
          {car.richContent && car.richContent.trim().length > 0 ? (
            <div
              className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-[#062A53] [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1 [&_a]:text-[#0054A6] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: car.richContent }}
            />
          ) : (
            <div className="space-y-1.5 text-xs text-slate-600">
              <h3 className="font-bold text-sm text-[#062A53]">শর্তাবলি ও তথ্যাবলি:</h3>
              <ol className="list-decimal list-inside space-y-1">
                <li>সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর শোরুমে সরাসরি গাড়ি পরিদর্শন ও টেস্ট ড্রাইভের সুবিধা রয়েছে।</li>
                <li>সকল গাড়ির কাগজপত্র, বিআরটিএ রেজিস্ট্রেশন ও মালিকানা সংক্রান্ত ডকুমেন্ট যাচাইকৃত।</li>
                <li>আবেদন সাপেক্ষে ব্যাংক লোন ও কর্পোরেট ফ্লিট সুবিধা পাওয়া যাবে।</li>
              </ol>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openBookingModal({ mode: "buy-car", car })}
              className="h-11 px-6 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>ক্রয়ের জন্য যোগাযোগ করুন</span>
            </button>

            <button
              type="button"
              onClick={() => openBookingModal({ mode: "test-drive", car })}
              className="h-11 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>টেস্ট ড্রাইভ বুক করুন</span>
            </button>

            <a
              href="tel:+8801974796781"
              className="h-11 px-5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>মূল্য জানতে কল করুন: 01974796781</span>
            </a>
          </div>
        </div>
      </section>

      {/* Related Vehicles */}
      <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#062A53]">
                সংশ্লিষ্ট অন্যান্য গাড়ি
              </h2>
              <div className="w-28 h-1 bg-[#D91E2A] mt-1.5" />
            </div>
            <Link href="/cars" className="text-sm font-bold text-[#0054A6] hover:text-[#D91E2A]">
              সকল গাড়ি দেখুন →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCars.slice(0, 3).map((rel) => (
              <CarCard key={rel.id} car={rel} showBuyNow={false} />
            ))}
          </div>
        </div>
      </section>

      <CarDetailsPrintDocument
        car={car}
        conditionLabel={conditionLabel}
        specEntries={specEntries}
      />
    </div>
  );
}
