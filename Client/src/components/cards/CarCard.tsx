"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Fuel, Gauge, Settings2, ShieldCheck } from "lucide-react";
import type { Car } from "@/data/types";

interface CarCardProps {
  car: Car;
  view?: "grid" | "list";
  showBuyNow?: boolean;
}

export function CarCard({ car, view = "grid" }: CarCardProps) {
  const isNew = car.condition === "New";

  const badgeClass = isNew
    ? "bg-[#D91E2A] text-white"
    : "bg-[#0B192C] text-white";

  const conditionLabel = isNew ? "নতুন" : "রিকন্ডিশনড";

  if (view === "list") {
    return (
      <article className="w-full bg-white rounded-[4px] border border-[#E2E8F0] hover:border-slate-300 overflow-hidden shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(11,25,44,0.12)] transition-all flex flex-col md:flex-row">
        <div className="relative md:w-80 h-56 md:h-auto shrink-0 bg-[#F4F6F9]">
          <Image
            src={car.thumbnail || car.images[0]}
            alt={`${car.year} ${car.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover"
          />
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold tracking-wide shadow-xs ${badgeClass}`}
          >
            {conditionLabel}
          </span>
        </div>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 truncate">
                  {car.make} • {car.vehicleType}
                </p>
                <Link
                  href={`/cars/${car.slug}`}
                  className="font-heading text-2xl font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors truncate block"
                >
                  {car.name} {car.year}
                </Link>
              </div>
              <span className="px-2.5 py-1 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-[11px] font-bold text-[#0B192C] shrink-0">
                {car.horsepower} • {car.drivetrain}
              </span>
            </div>

            <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">{car.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-[#E2E8F0] text-xs font-medium text-slate-600 tabular-nums">
              <div className="flex items-center gap-1.5 truncate">
                <Gauge className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span className="truncate">{car.mileage.toLocaleString()} মাইল</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <ShieldCheck className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span className="truncate">{conditionLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <Settings2 className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span className="truncate">{car.transmission}</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <Fuel className="w-4 h-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span className="truncate">{car.fuelType}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/cars/${car.slug}`}
              className="px-5 h-10 inline-flex items-center justify-center rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#D91E2A] hover:border-[#D91E2A] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              বিস্তারিত দেখুন
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="w-full group bg-white rounded-[4px] border border-[#E2E8F0] hover:border-[#0054A6] overflow-hidden shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(0,84,166,0.16)] transition-colors duration-200 flex flex-col"
    >
      <Link href={`/cars/${car.slug}`} className="relative aspect-[16/10] bg-[#F4F6F9] block overflow-hidden border-b border-[#E2E8F0]">
        <Image
          src={car.thumbnail || car.images[0]}
          alt={`${car.year} ${car.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold tracking-wide shadow-xs ${badgeClass}`}
        >
          {conditionLabel}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-wide text-slate-500 truncate">
            {car.make} <span className="text-slate-300 mx-1">•</span> {car.vehicleType}
          </p>
          <Link
            href={`/cars/${car.slug}`}
            className="font-heading text-xl font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors mt-1 block truncate"
          >
            {car.name} {car.year}
          </Link>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-3.5 py-3.5 border-y border-[#E2E8F0] text-xs font-medium text-slate-600 tabular-nums">
            <div className="flex items-center gap-1.5 truncate">
              <Gauge className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span className="truncate">{car.mileage.toLocaleString()} মাইল</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span className="truncate">{conditionLabel}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <Settings2 className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <Fuel className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span className="truncate">{car.fuelType}</span>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Link
            href={`/cars/${car.slug}`}
            className="w-full h-10 inline-flex items-center justify-center rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#D91E2A] hover:border-[#D91E2A] hover:text-white font-heading font-bold text-xs tracking-wide transition-colors"
          >
            বিস্তারিত দেখুন
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
