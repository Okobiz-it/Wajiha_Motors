"use client";

import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, Settings2, ShieldCheck } from "lucide-react";
import type { Car } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";

interface CarCardProps {
  car: Car;
  view?: "grid" | "list";
  showBuyNow?: boolean;
}

export function CarCard({ car, view = "grid", showBuyNow = true }: CarCardProps) {
  const { openBookingModal } = useFixTurbo();
  const isNew = car.condition === "New";

  const badgeClass = isNew
    ? "bg-[#D91E2A] text-white"
    : "bg-[#0B192C] text-white";

  if (view === "list") {
    return (
      <article className="bg-white rounded-[4px] border border-[#E2E8F0] hover:border-slate-300 overflow-hidden shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(11,25,44,0.12)] transition-all flex flex-col md:flex-row">
        <div className="relative md:w-80 h-56 md:h-auto shrink-0 bg-[#F4F6F9]">
          <Image
            src={car.images[0]}
            alt={`${car.year} ${car.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover"
          />
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold uppercase tracking-wider shadow-xs ${badgeClass}`}
          >
            {car.condition}
          </span>
        </div>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500">
                  {car.make} • {car.vehicleType}
                </p>
                <Link
                  href={`/cars/${car.slug}`}
                  className="font-heading text-2xl font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors"
                >
                  {car.name} {car.year}
                </Link>
              </div>
              <span className="px-2.5 py-1 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#0B192C]">
                {car.horsepower} • {car.drivetrain}
              </span>
            </div>

            <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">{car.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-[#E2E8F0] text-xs font-medium text-slate-600 tabular-nums">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>{car.mileage.toLocaleString()} mi</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>{car.condition}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Settings2 className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>{car.transmission}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Fuel className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
                <span>{car.fuelType}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/cars/${car.slug}`}
              className="px-5 h-10 inline-flex items-center justify-center rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-[0.06em] transition-colors"
            >
              View Details
            </Link>
            {showBuyNow && (
              <button
                type="button"
                onClick={() => openBookingModal({ mode: "buy-car", car })}
                className="px-6 h-10 inline-flex items-center justify-center rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-[0.06em] transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-[4px] border border-[#E2E8F0] hover:border-slate-300 overflow-hidden shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(11,25,44,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <Link href={`/cars/${car.slug}`} className="relative aspect-[16/10] bg-[#F4F6F9] block overflow-hidden border-b border-[#E2E8F0]">
        <Image
          src={car.images[0]}
          alt={`${car.year} ${car.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold uppercase tracking-wider shadow-xs ${badgeClass}`}
        >
          {car.condition}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500">
            {car.make} <span className="text-slate-300 mx-1">•</span> {car.vehicleType}
          </p>
          <Link
            href={`/cars/${car.slug}`}
            className="font-heading text-xl font-bold text-[#0B192C] hover:text-[#D91E2A] transition-colors mt-1 block line-clamp-1"
          >
            {car.name} {car.year}
          </Link>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-3.5 py-3.5 border-y border-[#E2E8F0] text-xs font-medium text-slate-600 tabular-nums">
            <div className="flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span>{car.mileage.toLocaleString()} mi</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span>{car.condition}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Settings2 className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
              <span>{car.fuelType}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className={`grid ${showBuyNow ? "grid-cols-2" : "grid-cols-1"} gap-2.5`}>
            <Link
              href={`/cars/${car.slug}`}
              className="h-10.5 px-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center transition-colors"
            >
              View Details
            </Link>
            {showBuyNow && (
              <button
                type="button"
                onClick={() => openBookingModal({ mode: "buy-car", car })}
                className="h-10.5 px-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
