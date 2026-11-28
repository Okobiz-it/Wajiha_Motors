"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  Car,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CAR_PARTS } from "@/data/parts";
import type { PartCategory } from "@/data/types";
import { PartCard } from "@/components/cards/PartCard";

const CATEGORIES: PartCategory[] = [
  "Wheels & Tires",
  "Brakes & Rotors",
  "Headlights & Lighting",
  "Fluids & Chemicals",
  "Suspension",
  "Interiors",
];

const BRANDS = ["Brembo", "BBS", "OSRAM", "Mobil 1", "Michelin", "Bilstein", "Bosch", "WeatherTech"];
const MAKES = ["Toyota", "BMW", "Honda", "Ford", "Mercedes", "Nissan"];
const MODELS_BY_MAKE: Record<string, string[]> = {
  Toyota: ["RAV4", "Camry", "Tacoma"],
  BMW: ["330i", "X5"],
  Honda: ["Civic", "Civic Type R", "CR-V"],
  Ford: ["F-150", "Mustang GT"],
  Mercedes: ["AMG C43", "E 350"],
  Nissan: ["Z", "Ariya"],
};
const ENGINES = ["2.0L Turbo", "2.5L Hybrid", "3.0L Twin-Turbo", "3.5L EcoBoost", "5.0L V8", "1.5L Turbo"];
const PAGE_SIZE = 9;

export function PartsListingClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialMake = (() => {
    const m = searchParams.get("make");
    return m && MAKES.includes(m) ? m : "";
  })();

  // Compatibility bar state
  const [compatMake, setCompatMake] = useState(initialMake);
  const [compatModel, setCompatModel] = useState("");
  const [compatEngine, setCompatEngine] = useState("");

  // Applied vehicle compatibility filter
  const [appliedMake, setAppliedMake] = useState(initialMake);
  const [appliedModel, setAppliedModel] = useState("");
  const [appliedEngine, setAppliedEngine] = useState("");

  // Sidebar filters
  const [keyword, setKeyword] = useState(() => searchParams.get("q") || "");
  const [selectedCategories, setSelectedCategories] = useState<PartCategory[]>(() => {
    const cat = searchParams.get("category") as PartCategory | null;
    return cat && CATEGORIES.includes(cat) ? [cat] : [];
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleCompatSearch = (e: FormEvent) => {
    e.preventDefault();
    setAppliedMake(compatMake);
    setAppliedModel(compatModel);
    setAppliedEngine(compatEngine);
    setCurrentPage(1);
  };

  const resetAll = () => {
    setCompatMake("");
    setCompatModel("");
    setCompatEngine("");
    setAppliedMake("");
    setAppliedModel("");
    setAppliedEngine("");
    setKeyword("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(1500);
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
    let list = CAR_PARTS.filter((part) => {
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const hay = `${part.name} ${part.brand} ${part.category} ${part.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(part.category)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(part.brand)) return false;
      if (maxPrice < 1500 && part.price > maxPrice) return false;
      if (inStockOnly && !part.inStock) return false;

      if (appliedMake && !part.compatibleMakes.includes(appliedMake)) return false;
      if (
        appliedModel &&
        !part.compatibleModels.includes("All Models") &&
        !part.compatibleModels.includes(appliedModel)
      ) {
        return false;
      }
      if (
        appliedEngine &&
        !part.compatibleEngines.includes("All Engines") &&
        !part.compatibleEngines.includes(appliedEngine)
      ) {
        return false;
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
    keyword,
    selectedCategories,
    selectedBrands,
    maxPrice,
    inStockOnly,
    appliedMake,
    appliedModel,
    appliedEngine,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredParts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedParts = filteredParts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const availableModels = compatMake ? MODELS_BY_MAKE[compatMake] || [] : [];

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <h2 className="font-heading text-lg font-extrabold uppercase text-[#0B192C]">
          Filter Parts
        </h2>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label htmlFor="parts-keyword" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Search Keyword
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
            placeholder="Part name, SKU, brand..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Category
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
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

      {/* Price Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Max Price</h3>
          <span className="text-xs font-bold text-[#D91E2A]">
            {maxPrice >= 1500 ? "৳1,500+" : `৳${maxPrice}`}
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={1500}
          step={25}
          value={maxPrice}
          aria-label="Maximum part price"
          onChange={(e) => {
            setCurrentPage(1);
            setMaxPrice(Number(e.target.value));
          }}
          className="w-full accent-[#D91E2A] cursor-pointer"
        />
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Brand
        </h3>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
          {BRANDS.map((brand) => (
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

      {/* In-Stock Toggle */}
      <div className="pt-2 border-t border-[#E2E8F0]">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm font-semibold text-[#0B192C]">In-Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setCurrentPage(1);
              setInStockOnly(e.target.checked);
            }}
            className="w-4 h-4 accent-[#D91E2A] rounded"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      {/* 1. Top Vehicle Compatibility Bar (Dark Navy) */}
      <section className="bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">Buy Parts</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D91E2A] mb-1">
                <Car className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guaranteed Fitment</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase">
                Genuine OEM &amp; Performance Parts
              </h1>
            </div>

            <form
              onSubmit={handleCompatSearch}
              className="bg-[#142640] border border-white/10 rounded-xl p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 lg:w-[680px]"
            >
              <select
                aria-label="Select vehicle make"
                value={compatMake}
                onChange={(e) => {
                  setCompatMake(e.target.value);
                  setCompatModel("");
                }}
                className="px-3 py-2.5 rounded-lg bg-white text-[#0B192C] text-sm font-medium focus:outline-none"
              >
                <option value="">Select Make</option>
                {MAKES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select vehicle model"
                value={compatModel}
                onChange={(e) => setCompatModel(e.target.value)}
                disabled={!compatMake}
                className="px-3 py-2.5 rounded-lg bg-white disabled:bg-slate-200 text-[#0B192C] text-sm font-medium focus:outline-none"
              >
                <option value="">{compatMake ? "All Models" : "Select Model"}</option>
                {availableModels.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select vehicle engine"
                value={compatEngine}
                onChange={(e) => setCompatEngine(e.target.value)}
                className="px-3 py-2.5 rounded-lg bg-white text-[#0B192C] text-sm font-medium focus:outline-none"
              >
                <option value="">Any Engine</option>
                {ENGINES.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
              >
                Search Parts
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. Sidebar + 3-Column Product Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#0B192C] text-white text-sm font-bold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>{mobileFiltersOpen ? "Hide Filters" : "Filter Parts"}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500">
              {filteredParts.length} parts found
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
                  Showing <span className="text-[#D91E2A]">{paginatedParts.length}</span> of{" "}
                  {filteredParts.length} parts
                </span>
                {appliedMake && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0B192C] text-white text-xs">
                    Fits: {appliedMake} {appliedModel} {appliedEngine}
                    <button
                      type="button"
                      aria-label="Clear compatibility filter"
                      onClick={() => {
                        setCompatMake("");
                        setCompatModel("");
                        setCompatEngine("");
                        setAppliedMake("");
                        setAppliedModel("");
                        setAppliedEngine("");
                      }}
                      className="ml-1 hover:text-[#D91E2A] cursor-pointer"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="parts-sort" className="text-xs font-bold uppercase text-slate-500">
                  Sort By:
                </label>
                <select
                  id="parts-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-[#0B192C]"
                >
                  <option value="featured">Trending First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {paginatedParts.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-12 text-center space-y-4">
                <h3 className="font-heading text-2xl font-bold uppercase text-[#0B192C]">
                  No Matching Auto Parts
                </h3>
                <p className="text-sm text-slate-600">
                  No parts matched your current compatibility or filter criteria.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-5 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedParts.map((part) => (
                  <PartCard key={part.id} part={part} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Parts pagination" className="flex items-center justify-center gap-2 pt-4">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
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
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 h-10 rounded-lg bg-[#0B192C] disabled:bg-slate-200 disabled:text-slate-400 text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
