"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { CarPart, PartCategory, StoreBrand, StoreCategory } from "@/data/types";
import { PartCard } from "@/components/cards/PartCard";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";
import { CustomSelect } from "@/components/ui/CustomSelect";

const PAGE_SIZE = 12;

interface PartsListingClientProps {
  parts?: CarPart[];
  categories?: StoreCategory[];
  brands?: StoreBrand[];
}

export function PartsListingClient(props: PartsListingClientProps) {
  const searchParams = useSearchParams();
  return <PartsListingInner key={searchParams.toString()} {...props} />;
}

function PartsListingInner({
  parts = [],
  categories = [],
  brands = [],
}: PartsListingClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryList = useMemo(() => {
    const fromAdmin = categories.filter((c) => c.active && c.vertical === "Parts").map((c) => c.name);
    return Array.from(new Set([...fromAdmin, ...parts.map((p) => p.category)]));
  }, [categories, parts]);

  const brandList = useMemo(() => {
    const fromAdmin = brands
      .filter((b) => b.active && (b.type === "Parts" || b.type === "Vehicles & Parts" || b.type === "All"))
      .map((b) => b.name);
    return Array.from(new Set([...fromAdmin, ...parts.map((p) => p.brand)]));
  }, [brands, parts]);

  const { sliderMin, sliderMax } = useMemo(() => {
    const prices = parts.map((p) => p.price).filter((p) => Number.isFinite(p) && p >= 0);
    if (prices.length === 0) return { sliderMin: 0, sliderMax: 1000 };
    const min = Math.floor(Math.min(...prices));
    const max = Math.ceil(Math.max(...prices));
    return {
      sliderMin: min === max ? Math.max(0, min - 100) : min,
      sliderMax: max,
    };
  }, [parts]);

  // Applied vehicle compatibility filter (from URL query if any)
  const [appliedMake, setAppliedMake] = useState(() => searchParams.get("make") || "");

  // Sidebar filters
  const [keyword, setKeyword] = useState(() => searchParams.get("q") || "");
  const [selectedCategories, setSelectedCategories] = useState<PartCategory[]>(() => {
    const cat = searchParams.get("category");
    if (!cat) return [];
    const matched = categoryList.find((c) => c.toLowerCase() === cat.toLowerCase());
    return [(matched || cat) as PartCategory];
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const b = searchParams.get("brand");
    if (!b) return [];
    const matched = brandList.find((br) => br.toLowerCase() === b.toLowerCase());
    return [matched || b];
  });
  const [maxPrice, setMaxPrice] = useState(sliderMax);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAll = () => {
    setAppliedMake("");
    setKeyword("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(sliderMax);
    setInStockOnly(false);
    setSortBy("featured");
    setCurrentPage(1);
    router.replace("/parts", { scroll: false });
  };

  const toggleItem = <T,>(arr: T[], item: T, setter: (v: T[]) => void) => {
    setCurrentPage(1);
    setter(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const filteredParts = useMemo(() => {
    let list = parts.filter((part) => {
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const hay = `${part.name} ${part.subtitle || ""} ${part.shortDescription || ""} ${part.brand} ${part.category} ${part.sku} ${(part.compatibleMakes || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.some((c) => c.toLowerCase() === part.category.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedBrands.length > 0 &&
        !selectedBrands.some((b) => b.toLowerCase() === part.brand.toLowerCase())
      ) {
        return false;
      }
      if (maxPrice < sliderMax && part.price > maxPrice) return false;
      if (inStockOnly && !part.inStock) return false;

      if (appliedMake) {
        const qMake = appliedMake.toLowerCase();
        const fits =
          (part.compatibleMakes || []).some((m) => m.toLowerCase() === qMake) ||
          part.brand.toLowerCase() === qMake;
        if (!fits) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.trending)) - Number(Boolean(a.trending)));
    }

    return list;
  }, [
    parts,
    keyword,
    selectedCategories,
    selectedBrands,
    maxPrice,
    sliderMax,
    inStockOnly,
    appliedMake,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredParts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedParts = filteredParts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <h2 className="font-heading text-lg font-extrabold text-[#0B192C]">
          পার্টস ফিল্টার
        </h2>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>রিসেট</span>
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label htmlFor="parts-keyword" className="block text-xs font-bold tracking-wider text-slate-500 mb-2">
          নাম দিয়ে খুঁজুন
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="parts-keyword"
            type="search"
            value={keyword}
            onChange={(e) => {
              setCurrentPage(1);
              setKeyword(e.target.value);
            }}
            placeholder="পার্টসের নাম বা ব্র্যান্ড..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">
          ক্যাটাগরি
        </h3>
        <div className="space-y-2">
          {categoryList.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleItem(selectedCategories, cat, setSelectedCategories)}
                className="w-4 h-4 accent-[#D91E2A] rounded"
              />
              <span className="font-medium">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">
          ব্র্যান্ড
        </h3>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
          {brandList.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-[13px] text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleItem(selectedBrands, brand, setSelectedBrands)}
                className="w-4 h-4 accent-[#D91E2A] rounded-[4px] shrink-0"
              />
              <span className="font-medium leading-tight">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold tracking-wider text-slate-500">সর্বোচ্চ মূল্য</h3>
          <span className="text-xs font-bold text-[#D91E2A]">
            {maxPrice >= sliderMax ? `৳${sliderMax.toLocaleString()}+` : `৳${maxPrice.toLocaleString()}`}
          </span>
        </div>
        <input
          type="range"
          min={sliderMin}
          max={sliderMax}
          step={1}
          value={maxPrice}
          aria-label="সর্বোচ্চ পার্টস মূল্য"
          onChange={(e) => {
            setCurrentPage(1);
            setMaxPrice(Number(e.target.value));
          }}
          className="w-full accent-[#D91E2A] cursor-pointer"
        />
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      {/* 1. Corporate Hero Banner */}
      <PageHeroBanner
        breadcrumb="পার্টস কিনুন"
        eyebrow="সঠিক ফিটমেন্ট গ্যারান্টি"
        title="গাড়ির জন্য প্রয়োজনীয় সব পার্টস"
        description="বিশ্বস্ত ব্র্যান্ডের জেনুইন OEM ও পারফরম্যান্স পার্টসের সমাহার, যেখানে পাবেন মানসম্মত পণ্য, সঠিক ফিটমেন্ট এবং সারাদেশে দ্রুত ডেলিভারির সুবিধা।"
      />

      {/* 2. Sidebar + 3-Column Product Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#0B192C] text-white text-sm font-bold tracking-wide cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>{mobileFiltersOpen ? "ফিল্টার লুকান" : "পার্টস ফিল্টার করুন"}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500">
              {filteredParts.length} টি পার্টস পাওয়া গেছে
            </span>
          </div>

          <aside
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } lg:block w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] p-6`}
          >
            {sidebarContent}
          </aside>

          <div className="flex-1 w-full space-y-6">
            {/* Toolbar */}
            <div className="bg-[#F4F6F9] rounded-xl border border-[#E2E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#0B192C]">
                <span>
                  মোট {filteredParts.length} টির মধ্যে{" "}
                  <span className="text-[#D91E2A]">{paginatedParts.length}</span> টি দেখানো হচ্ছে
                </span>
                {appliedMake && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0B192C] text-white text-xs">
                    উপযোগী: {appliedMake}
                    <button
                      type="button"
                      aria-label="ফিটমেন্ট ফিল্টার মুছুন"
                      onClick={() => setAppliedMake("")}
                      className="ml-1 hover:text-[#D91E2A] cursor-pointer"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="parts-sort" className="text-xs font-bold text-slate-500 whitespace-nowrap shrink-0">
                    বাছাই করুন:
                  </label>
                  <CustomSelect
                    id="parts-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-[#0B192C] min-w-[160px]"
                  >
                    <option value="featured">সবচেয়ে জনপ্রিয়</option>
                    <option value="price-asc">দাম: কম থেকে বেশি</option>
                    <option value="price-desc">দাম: বেশি থেকে কম</option>
                    <option value="rating">সর্বোচ্চ রেটিং</option>
                  </CustomSelect>
                </div>

                <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
                  <button
                    type="button"
                    aria-label="গ্রিড ভিউ"
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-md cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-[#0B192C] text-white"
                        : "text-slate-500 hover:text-[#0B192C]"
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="লিস্ট ভিউ"
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-md cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#0B192C] text-white"
                        : "text-slate-500 hover:text-[#0B192C]"
                    }`}
                  >
                    <List className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {paginatedParts.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-12 text-center space-y-4">
                <h3 className="font-heading text-2xl font-bold text-[#0B192C]">
                  কোনো অটো পার্টস পাওয়া যায়নি
                </h3>
                <p className="text-sm text-slate-600">
                  আপনার নির্বাচিত ফিল্টারের সাথে কোনো পণ্য মেলেনি। অনুগ্রহ করে ফিল্টার পরিবর্তন করুন।
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-5 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs tracking-wide cursor-pointer"
                >
                  সব ফিল্টার রিসেট করুন
                </button>
              </div>
            ) : (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                {paginatedParts.map((part) => (
                  <PartCard key={part.id} part={part} viewMode={viewMode} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="পার্টস পৃষ্ঠা ন্যাভিগেশন" className="flex items-center justify-center gap-2 pt-4">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => goToPage(pageNum)}
                      className={`w-10 h-10 rounded-lg font-heading font-bold text-sm cursor-pointer ${
                        pageNum === safePage
                          ? "bg-[#D91E2A] text-white"
                          : "bg-[#F4F6F9] text-[#0B192C] border border-[#E2E8F0]"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
                  className="px-4 h-10 rounded-lg bg-[#0B192C] disabled:bg-slate-200 disabled:text-slate-400 text-white font-heading font-bold text-xs tracking-wide cursor-pointer disabled:cursor-not-allowed"
                >
                  পরবর্তী
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
