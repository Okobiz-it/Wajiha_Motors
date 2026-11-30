import Image from "next/image";
import type { ReactNode } from "react";
import type { StoreBrand } from "@/data/types";

interface BrandLogoItem {
  name: string;
  tag: string;
  logo?: string;
  svg?: ReactNode;
}

const BRAND_LOGOS: BrandLogoItem[] = [
  {
    name: "TATA MOTORS",
    tag: "Commercial & EV",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="20" rx="28" ry="15" fill="none" stroke="#0054A6" strokeWidth="3" />
        <path d="M16 14h32M32 14v17" stroke="#0054A6" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "MAHINDRA",
    tag: "SUV & Utility",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <path
          d="M10 30L22 10l10 11 10-11 12 20h-7L42 19l-10 11-10-11-5 11H10z"
          fill="#D91E2A"
        />
      </svg>
    ),
  },
  {
    name: "ASHOK LEYLAND",
    tag: "Heavy Fleet",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <rect x="6" y="7" width="52" height="26" rx="4" fill="#0054A6" />
        <path d="M16 28L26 12l10 16M19 23h14M40 12v16h10" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "TOYOTA",
    tag: "Vehicles & OEM",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="20" rx="25" ry="14" fill="none" stroke="#D91E2A" strokeWidth="2.6" />
        <ellipse cx="32" cy="20" rx="8" ry="13.5" fill="none" stroke="#D91E2A" strokeWidth="2.4" />
        <ellipse cx="32" cy="14" rx="16" ry="5" fill="none" stroke="#D91E2A" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    name: "HONDA",
    tag: "Genuine Parts",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <rect x="12" y="6" width="40" height="28" rx="6" fill="none" stroke="#062A53" strokeWidth="2.8" />
        <path d="M22 12l2 16M42 12l-2 16M23 21h18" stroke="#062A53" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "MITSUBISHI",
    tag: "4x4 & Commercial",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <polygon points="32,6 38,17 32,25 26,17" fill="#D91E2A" />
        <polygon points="32,25 20,25 14,34 26,34" fill="#D91E2A" />
        <polygon points="32,25 44,25 50,34 38,34" fill="#D91E2A" />
      </svg>
    ),
  },
  {
    name: "ISUZU",
    tag: "Diesel & Trucks",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <rect x="6" y="9" width="52" height="22" rx="3" fill="#D91E2A" />
        <text x="32" y="25" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900" fontFamily="sans-serif">
          ISUZU
        </text>
      </svg>
    ),
  },
  {
    name: "HINO",
    tag: "Heavy Transport",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="20" rx="26" ry="14" fill="none" stroke="#D91E2A" strokeWidth="2.8" />
        <path d="M16 20c8-9 24-9 32 0M16 20c8 9 24 9 32 0" fill="none" stroke="#D91E2A" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    name: "SUZUKI",
    tag: "Compact & Hybrid",
    svg: (
      <svg viewBox="0 0 64 40" className="w-20 h-12 shrink-0" aria-hidden="true">
        <path d="M20 13l14-6 12 6-14 6 14 7-14 7-14-7 14-6z" fill="#0054A6" />
      </svg>
    ),
  },
  {
    name: "EICHER",
    tag: "Commercial & Trucks",
    svg: (
      <Image
        src="/images/eicher-logo.png"
        alt="Eicher"
        width={120}
        height={48}
        className="w-24 h-12 object-contain shrink-0"
      />
    ),
  },
];

export function BrandsMarqueeSection({ brands }: { brands?: StoreBrand[] }) {
  const svgByName = new Map(BRAND_LOGOS.map((b) => [b.name.toLowerCase(), b.svg]));

  const displayBrands: BrandLogoItem[] =
    brands && brands.length > 0
      ? brands
          .filter((b) => b.active !== false && b.showOnHome !== false)
          .map((b) => ({
            name: b.name,
            tag: b.tagline || b.country || "",
            logo: b.logo,
            svg: b.logo ? undefined : svgByName.get(b.name.toUpperCase().toLowerCase()),
          }))
      : BRAND_LOGOS;

  return (
    <section className="py-12 bg-[#F5F7FA] border-y border-[#DCE3EC]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-center gap-4">
        <div className="h-[2px] flex-1 bg-[#DCE3EC]" />
        <div className="text-center px-2">
          <span className="block text-[11px] font-bold tracking-widest text-[#D91E2A]">
            বিশ্বমানের অটোমোবাইল পার্টনার
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#062A53]">
            জনপ্রিয় ব্র্যান্ডসমূহ
          </h2>
        </div>
        <div className="h-[2px] flex-1 bg-[#DCE3EC]" />
      </div>

      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {displayBrands.map((brand) => (
            <div
              key={brand.name}
              className="ft-brand-card bg-white rounded-[4px] border border-[#DCE3EC] px-4 py-6 flex flex-col items-center justify-center text-center gap-3 shadow-2xs cursor-pointer"
            >
              <div className="h-14 flex items-center justify-center">
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={120}
                    height={56}
                    className="w-24 h-12 object-contain shrink-0"
                  />
                ) : brand.svg ? (
                  brand.svg
                ) : (
                  <div className="w-14 h-12 rounded-[4px] bg-[#0054A6]/10 text-[#0054A6] font-heading font-extrabold text-base flex items-center justify-center uppercase">
                    {brand.name.slice(0, 2)}
                  </div>
                )}
              </div>
              <p className="w-full font-heading text-xs sm:text-sm font-extrabold text-[#062A53] truncate">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
