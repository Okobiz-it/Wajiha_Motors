"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Clock, Star } from "lucide-react";
import type { AutoService } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";

interface ServiceCardProps {
  service: AutoService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { openBookingModal } = useFixTurbo();
  const isHighlighted = Boolean(service.highlighted);

  return (
    <article
      className={`group rounded-[4px] bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
        isHighlighted
          ? "border-2 border-[#D91E2A] shadow-[0_12px_28px_-10px_rgba(217,30,42,0.18)]"
          : "border border-[#E2E8F0] hover:border-slate-300 shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(11,25,44,0.12)]"
      }`}
    >
      <div>
        {/* Clean Image Header */}
        <Link
          href={`/services/${service.slug}`}
          className="relative aspect-[16/10] bg-[#0B192C] block overflow-hidden border-b border-[#E2E8F0]"
        >
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {service.badge && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 rounded-[4px] text-[11px] font-bold uppercase tracking-wider shadow-xs ${
                isHighlighted ? "bg-[#D91E2A] text-white" : "bg-[#0B192C] text-white"
              }`}
            >
              {service.badge}
            </span>
          )}
        </Link>

        {/* Clean Card Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.06em]">
              <span className="text-slate-500 inline-flex items-center gap-1.5">
                <span>{service.category}</span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-[#0B192C]">
                  <Clock className="w-3 h-3 text-[#D91E2A]" aria-hidden="true" />
                  {service.duration}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#0B192C] tabular-nums">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-current" aria-hidden="true" />
                {service.rating.toFixed(1)}
              </span>
            </div>

            <Link
              href={`/services/${service.slug}`}
              className="font-heading text-xl font-extrabold uppercase text-[#0B192C] hover:text-[#D91E2A] transition-colors leading-snug min-h-[3rem] line-clamp-2 block"
            >
              {service.name}
            </Link>

            <div className="flex items-center justify-between gap-2 pt-1 tabular-nums">
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-3xl font-extrabold text-[#D91E2A] leading-none">
                  ৳{service.basePrice.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">starting</span>
              </div>
              {service.savingsLabel && (
                <span className="px-2 py-0.5 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase">
                  {service.savingsLabel}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 min-h-[2.625rem]">
            {service.shortDescription}
          </p>

          <ul className="space-y-2 pt-3 border-t border-[#E2E8F0]">
            {service.includedItems.slice(0, 4).map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] text-[#0B192C] leading-snug">
                <Check className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 pb-6 pt-1 grid grid-cols-2 gap-3">
        <Link
          href={`/services/${service.slug}`}
          className="h-10.5 px-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center transition-colors"
        >
          View Details
        </Link>
        <button
          type="button"
          onClick={() => openBookingModal({ mode: "appointment", service })}
          className="h-10.5 px-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center cursor-pointer transition-colors"
        >
          Send Inquiry
        </button>
      </div>
    </article>
  );
}
