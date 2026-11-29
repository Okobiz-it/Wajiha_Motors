import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroBannerProps {
  breadcrumb: string;
  eyebrow?: string;
  title: string;
  description: string;
}

/**
 * Unified corporate hero banner (blue gradient + diagonal red accent stripe)
 * used across About, Parts, Accessories, Services, Gallery, and Contact pages.
 */
export function PageHeroBanner({
  breadcrumb,
  title,
  description,
}: PageHeroBannerProps) {
  return (
    <section className="relative bg-gradient-to-r from-[#0054A6] via-[#053A7A] to-[#062A53] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 right-[46%] w-16 h-full bg-[#D91E2A] -skew-x-12"
      />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 relative z-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            হোম
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
          <span className="text-white font-semibold">{breadcrumb}</span>
        </nav>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
