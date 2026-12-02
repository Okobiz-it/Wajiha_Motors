"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  PhoneCall,
} from "lucide-react";
import type { AutoService } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";
import { ServiceCard } from "@/components/cards/ServiceCard";

interface ServiceDetailsClientProps {
  service: AutoService;
  otherServices?: AutoService[];
}

export function ServiceDetailsClient({
  service,
  otherServices = [],
}: ServiceDetailsClientProps) {
  const { openBookingModal } = useFixTurbo();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const galleryImages =
    service.images && service.images.length > 0 ? service.images : [service.image];

  const prevImage = () =>
    setActiveImageIdx((i) => (i === 0 ? galleryImages.length - 1 : i - 1));
  const nextImage = () =>
    setActiveImageIdx((i) => (i === galleryImages.length - 1 ? 0 : i + 1));

  const relatedServices = otherServices.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Breadcrumb & Back Link */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3 space-y-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0054A6]">
            হোম
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href="/services" className="hover:text-[#0054A6]">
            অটো সার্ভিস
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#062A53] font-semibold truncate">{service.name}</span>
        </nav>

        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ফিরে যান</span>
        </Link>
      </div>

      {/* Top Smooth Multi-Image Gallery */}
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
              style={{ transform: `translateX(-${activeImageIdx * 100}%)` }}
            >
              {galleryImages.map((img, idx) => (
                <div key={img + idx} className="relative h-full w-full shrink-0">
                  <Image
                    src={img}
                    alt={`${service.name} ছবি ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {galleryImages.length > 1 && (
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

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`ছবি ${idx + 1} দেখুন`}
                  className={`relative aspect-[16/10] rounded-[4px] overflow-hidden border-2 cursor-pointer ${
                    idx === activeImageIdx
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

      {/* Description, Specifications on Top, Service Scope on Bottom & Buy CTA */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-[4px] bg-[#0054A6]/10 text-[#0054A6] text-xs font-bold">
              {service.category}
            </span>
            {service.duration && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-[#062A53] text-xs font-bold">
                <Clock className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                <span>সময়কাল: {service.duration}</span>
              </span>
            )}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#062A53]">
            {service.name}
          </h1>
          {(service.subtitle || service.shortDescription) && (
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
              {service.subtitle || service.shortDescription}
            </p>
          )}
        </div>

        <div className="space-y-8">
          {(() => {
            const customSpecs = service.specs ? Object.entries(service.specs) : [];
            const specEntries: [string, string][] =
              customSpecs.length > 0
                ? customSpecs
                : [
                    ["বিভাগ", service.category],
                    ["আনুমানিক সময়", service.duration],
                    ["টেকনিশিয়ান মানদণ্ড", "ASE সার্টিফাইড মাস্টার ইঞ্জিনিয়ার"],
                  ];
            const mid = Math.ceil(specEntries.length / 2);
            const columns = [specEntries.slice(0, mid), specEntries.slice(mid)];

            return (
              <div className="space-y-3">
                <h2 className="font-heading text-lg font-extrabold text-[#0054A6]">
                  সার্ভিসের বিবরণ ও স্পেসিফিকেশন
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-6">
                  {columns.map((colEntries, colIdx) => (
                    <div
                      key={colIdx}
                      className={`border border-[#DCE3EC] overflow-hidden ${
                        colIdx === 0
                          ? "rounded-t-[4px] lg:rounded-[4px] border-b-0 lg:border-b"
                          : "rounded-b-[4px] lg:rounded-[4px]"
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

          <div className="space-y-3">
            <h2 className="font-heading text-lg font-extrabold text-[#0054A6] underline underline-offset-4">
              সার্ভিসের আওতাভুক্ত সুবিধাসমূহ
            </h2>
            {service.richContent && service.richContent.trim().length > 0 ? (
              <div
                className="text-sm text-slate-700 leading-relaxed space-y-2 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#062A53] [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1.5 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1.5 [&_a]:text-[#0054A6] [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: service.richContent }}
              />
            ) : (
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 leading-relaxed">
                {service.includedItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-[#DCE3EC] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openBookingModal({ mode: "appointment", service })}
            className="h-11 px-6 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            <span>এখনই বুকিং / অর্ডার করুন</span>
          </button>

          <a
            href="tel:+8801974796781"
            className="h-11 px-5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs sm:text-sm tracking-wide inline-flex items-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
            <span>হটলাইনে কল করুন: 01974796781</span>
          </a>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#062A53]">
                অন্যান্য অটো সার্ভিস
              </h2>
              <div className="w-28 h-1 bg-[#D91E2A] mt-1.5" />
            </div>
            <Link href="/services" className="text-sm font-bold text-[#0054A6] hover:text-[#D91E2A]">
              সকল সার্ভিস দেখুন →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
