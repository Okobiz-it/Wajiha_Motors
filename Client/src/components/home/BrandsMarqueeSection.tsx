import Image from "next/image";
import type { StoreBrand } from "@/data/types";

export function BrandsMarqueeSection({ brands = [] }: { brands?: StoreBrand[] }) {
  const displayBrands = brands.filter((b) => b.active !== false && b.showOnHome !== false);

  if (displayBrands.length === 0) return null;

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
              key={brand.id || brand.name}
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
