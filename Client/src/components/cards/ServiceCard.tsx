"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { AutoService } from "@/data/types";

interface ServiceCardProps {
  service: AutoService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="w-full group rounded-[4px] bg-white overflow-hidden flex flex-col justify-between transition-colors duration-200 border border-[#E2E8F0] hover:border-[#0054A6] shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(0,84,166,0.16)]"
    >
      <div>
        <Link
          href={`/services/${service.slug}`}
          className="relative aspect-[16/10] bg-[#0B192C] block overflow-hidden border-b border-[#E2E8F0]"
        >
          <Image
            src={service.thumbnail || service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="p-6 space-y-3 min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-slate-500 truncate">
            <span className="truncate">{service.category}</span>
            <span className="text-slate-300 shrink-0">•</span>
            <span className="inline-flex items-center gap-1 text-[#0B192C] shrink-0">
              <Clock className="w-3 h-3 text-[#D91E2A]" aria-hidden="true" />
              {service.duration}
            </span>
          </div>

          <Link
            href={`/services/${service.slug}`}
            className="font-heading text-xl font-extrabold text-[#0B192C] hover:text-[#D91E2A] transition-colors leading-snug truncate block"
          >
            {service.name}
          </Link>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 min-h-[2.625rem]">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-1">
        <Link
          href={`/services/${service.slug}`}
          className="w-full h-10.5 px-3 rounded-[4px] border border-[#0B192C] text-[#0B192C] hover:bg-[#D91E2A] hover:border-[#D91E2A] hover:text-white font-heading font-bold text-xs tracking-wide inline-flex items-center justify-center transition-colors"
        >
          বিস্তারিত দেখুন
        </Link>
      </div>
    </motion.article>
  );
}
