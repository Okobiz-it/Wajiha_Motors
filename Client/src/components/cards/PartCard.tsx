"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import type { CarPart } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";

interface PartCardProps {
  part: CarPart;
  basePath?: string;
}

export function PartCard({ part, basePath = "/parts" }: PartCardProps) {
  const router = useRouter();
  const { addToCart } = useFixTurbo();

  const handleBuyNow = () => {
    if (!part.inStock) return;
    addToCart(part, 1);
    router.push("/checkout");
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="w-full group bg-white rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] overflow-hidden shadow-[0_1px_3px_rgba(6,42,83,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(0,84,166,0.16)] transition-colors duration-200 flex flex-col"
    >
      <div className="relative aspect-[16/11] bg-[#F4F6F9] overflow-hidden border-b border-[#E2E8F0]">
        <Link href={`${basePath}/${part.slug}`} className="block w-full h-full">
          <Image
            src={part.images[0]}
            alt={part.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {part.discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold tracking-wide shadow-xs tabular-nums">
            -{part.discountPercent}% ছাড়
          </span>
        )}

        {!part.inStock && (
          <div className="absolute inset-x-0 bottom-0 bg-[#0B192C]/90 text-white text-[11px] font-bold tracking-wide text-center py-1.5">
            স্টক শেষ
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-wide text-slate-500 truncate">
            {part.brand} <span className="text-slate-300 mx-1">•</span> {part.category}
          </p>

          <Link
            href={`${basePath}/${part.slug}`}
            className="font-semibold text-[15px] text-[#0B192C] hover:text-[#D91E2A] transition-colors line-clamp-2 leading-snug min-h-[2.625rem] block"
          >
            {part.name}
          </Link>

          <div className="flex items-center gap-2 pt-0.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(part.rating) ? "fill-current" : "text-slate-200"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {part.rating.toFixed(1)} ({part.reviewCount})
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] space-y-3">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="font-heading text-2xl font-extrabold text-[#D91E2A] leading-none">
              ৳{part.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            {part.mrp > part.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                ৳{part.mrp.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!part.inStock}
            onClick={handleBuyNow}
            className={`w-full h-11 px-4 rounded-[4px] font-heading font-bold text-xs tracking-wide inline-flex items-center justify-center gap-2 transition-colors ${
              part.inStock
                ? "bg-[#D91E2A] hover:bg-[#B91C1C] text-white cursor-pointer"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{part.inStock ? "এখনই কিনুন" : "স্টক শেষ"}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
