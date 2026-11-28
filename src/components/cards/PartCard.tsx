"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Star } from "lucide-react";
import type { CarPart } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";

interface PartCardProps {
  part: CarPart;
}

export function PartCard({ part }: PartCardProps) {
  const router = useRouter();
  const { addToCart } = useFixTurbo();

  const handleBuyNow = () => {
    if (!part.inStock) return;
    addToCart(part, 1);
    router.push("/checkout");
  };

  return (
    <article className="group bg-white rounded-[4px] border border-[#E2E8F0] hover:border-slate-300 overflow-hidden shadow-[0_1px_3px_rgba(11,25,44,0.05)] hover:shadow-[0_12px_24px_-8px_rgba(11,25,44,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <div className="relative aspect-[16/11] bg-[#F4F6F9] overflow-hidden border-b border-[#E2E8F0]">
        <Link href={`/parts/${part.slug}`} className="block w-full h-full">
          <Image
            src={part.images[0]}
            alt={part.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {part.discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold uppercase tracking-wider shadow-xs tabular-nums">
            -{part.discountPercent}% OFF
          </span>
        )}

        {!part.inStock && (
          <div className="absolute inset-x-0 bottom-0 bg-[#0B192C]/90 text-white text-[11px] font-bold uppercase tracking-wider text-center py-1.5">
            Out of Stock
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500 truncate">
            {part.brand} <span className="text-slate-300 mx-1">•</span> {part.category}
          </p>

          <Link
            href={`/parts/${part.slug}`}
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
          <div className="flex items-baseline justify-between gap-2">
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
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {part.sku}
            </span>
          </div>

          <button
            type="button"
            disabled={!part.inStock}
            onClick={handleBuyNow}
            className={`w-full h-11 px-4 rounded-[4px] font-heading font-bold text-xs uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors ${
              part.inStock
                ? "bg-[#D91E2A] hover:bg-[#B91C1C] text-white cursor-pointer"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{part.inStock ? "Buy Now" : "Out of Stock"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
