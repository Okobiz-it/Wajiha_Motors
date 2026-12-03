"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Car, CarCondition, StoreBodyType, StoreBrand, StoreCategory, VehicleType } from "@/data/types";
import { CarCard } from "@/components/cards/CarCard";
import { useFixTurbo } from "@/context/FixTurboContext";

const USAGE_LABELS: Record<string, string> = {
  Passenger: "প্যাসেঞ্জার (Passenger)",
  Commercial: "কমার্শিয়াল (Commercial)",
};
type CarUsageType = string;

const CONDITIONS: CarCondition[] = ["New", "Refurbished"];
const PAGE_SIZE = 12;

interface CarsListingClientProps {
  cars?: Car[];
  brands?: StoreBrand[];
  bodyTypes?: StoreBodyType[];
  categories?: StoreCategory[];
}

export function CarsListingClient(props: CarsListingClientProps) {
  const searchParams = useSearchParams();
  return <CarsListingInner key={searchParams.toString()} {...props} />;
}

function CarsListingInner({
  cars = [],
  brands = [],
  bodyTypes = [],
  categories = [],
}: CarsListingClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openBookingModal } = useFixTurbo();

  const usageTypeList = useMemo(() => {
    const fromAdmin = categories
      .filter((c) => c.active && c.vertical === "Cars")
      .map((c) => c.name);
    const fromCars = cars.map((c) => c.usageType || (c.vehicleType === "Truck" ? "Commercial" : "Passenger"));
    const merged = Array.from(new Set([...fromAdmin, ...fromCars].filter(Boolean)));
    return merged.length > 0 ? merged : ["Passenger", "Commercial"];
  }, [categories, cars]);

  const brandList = useMemo(() => {
    const fromBrands = brands
      .filter((b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All"))
      .map((b) => b.name);
    return Array.from(new Set([...fromBrands, ...cars.map((c) => c.make)]));
  }, [brands, cars]);

  const vehicleTypeList = useMemo(() => {
    const fromAdmin = bodyTypes.filter((b) => b.active).map((b) => b.name);
    return Array.from(new Set([...fromAdmin, ...cars.map((c) => c.vehicleType)]));
  }, [bodyTypes, cars]);

  const [keyword, setKeyword] = useState(() => searchParams.get("q") || "");
  const [selectedUsageTypes, setSelectedUsageTypes] = useState<CarUsageType[]>(() => {
    const u = searchParams.get("usage");
    if (u) {
      const matched = usageTypeList.find((x) => x.toLowerCase() === u.toLowerCase());
      return [matched || u];
    }
    const t = searchParams.get("type");
    if (t?.toLowerCase() === "truck") return ["Commercial"];
    if (t) return ["Passenger"];
    return [];
  });
  const [selectedConditions, setSelectedConditions] = useState<CarCondition[]>(() => {
    const c = searchParams.get("condition");
    const matched = c ? CONDITIONS.find((cond) => cond.toLowerCase() === c.toLowerCase()) : undefined;
    return matched ? [matched] : [];
  });
  const [selectedTypes, setSelectedTypes] = useState<VehicleType[]>(() => {
    const t = searchParams.get("type");
    if (!t) return [];
    const matched = vehicleTypeList.find((vt) => vt.toLowerCase() === t.toLowerCase());
    return [(matched || t) as VehicleType];
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const b = searchParams.get("brand");
    if (!b) return [];
    const matched = brandList.find((br) => br.toLowerCase() === b.toLowerCase());
    return [matched || b];
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleItem = <T,>(arr: T[], item: T, setter: (v: T[]) => void) => {
    setCurrentPage(1);
    setter(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const resetAll = () => {
    setKeyword("");
    setSelectedUsageTypes([]);
    setSelectedConditions([]);
    setSelectedTypes([]);
    setSelectedBrands([]);
    setCurrentPage(1);
    router.replace("/cars", { scroll: false });
  };

  const filteredCars = useMemo(() => {
    const list = cars.filter((car) => {
      if (keyword.trim()) {
        const q = keyword.trim().toLowerCase();
        const hay = `${car.name} ${car.make} ${car.model} ${car.year} ${car.vehicleType} ${car.fuelType} ${car.transmission} ${car.description || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedUsageTypes.length > 0) {
        const usage: CarUsageType =
          car.usageType || (car.vehicleType === "Truck" ? "Commercial" : "Passenger");
        if (!selectedUsageTypes.some((u) => u.toLowerCase() === usage.toLowerCase())) return false;
      }
      if (
        selectedConditions.length > 0 &&
        !selectedConditions.some((c) => c.toLowerCase() === car.condition.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedTypes.length > 0 &&
        !selectedTypes.some((t) => t.toLowerCase() === car.vehicleType.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedBrands.length > 0 &&
        !selectedBrands.some((b) => b.toLowerCase() === car.make.toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [
    cars,
    keyword,
    selectedUsageTypes,
    selectedConditions,
    selectedTypes,
    selectedBrands,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredCars.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCars = filteredCars.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const startIdx = filteredCars.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endIdx = Math.min(safePage * PAGE_SIZE, filteredCars.length);

  // Active removable pills
  const activePills: { key: string; label: string; onRemove: () => void }[] = [
    ...(keyword.trim()
      ? [
          {
            key: `q-${keyword}`,
            label: `খোঁজ: ${keyword.trim()}`,
            onRemove: () => {
              setCurrentPage(1);
              setKeyword("");
            },
          },
        ]
      : []),
    ...selectedUsageTypes.map((u) => ({
      key: `usage-${u}`,
      label: u,
      onRemove: () => toggleItem(selectedUsageTypes, u, setSelectedUsageTypes),
    })),
    ...selectedBrands.map((b) => ({
      key: `brand-${b}`,
      label: b,
      onRemove: () => toggleItem(selectedBrands, b, setSelectedBrands),
    })),
    ...selectedTypes.map((t) => ({
      key: `type-${t}`,
      label: t,
      onRemove: () => toggleItem(selectedTypes, t, setSelectedTypes),
    })),
    ...selectedConditions.map((c) => ({
      key: `cond-${c}`,
      label: c,
      onRemove: () => toggleItem(selectedConditions, c, setSelectedConditions),
    })),
  ];

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <h2 className="font-heading text-lg font-extrabold text-[#0B192C]">ফিল্টার</h2>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>সব রিসেট</span>
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label htmlFor="cars-keyword" className="block text-xs font-bold tracking-wider text-slate-500 mb-2">
          নাম দিয়ে খুঁজুন
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="cars-keyword"
            type="search"
            value={keyword}
            onChange={(e) => {
              setCurrentPage(1);
              setKeyword(e.target.value);
            }}
            placeholder="গাড়ির নাম, মডেল বা ব্র্যান্ড..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
          />
        </div>
      </div>

      {/* 1. Car Usage Type */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">গাড়ির ধরন</h3>
        <div className="space-y-2">
          {usageTypeList.map((u) => (
            <label key={u} className="flex items-center gap-2.5 text-sm text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedUsageTypes.includes(u)}
                onChange={() => toggleItem(selectedUsageTypes, u, setSelectedUsageTypes)}
                className="w-4 h-4 accent-[#D91E2A] rounded"
              />
              <span className="font-medium">{USAGE_LABELS[u] || u}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 2. Brand */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">
          ব্র্যান্ড
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {brandList.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-sm text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleItem(selectedBrands, brand, setSelectedBrands)}
                className="w-4 h-4 accent-[#D91E2A] rounded"
              />
              <span className="font-medium">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 3. Body Type */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">
          বডি টাইপ
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {vehicleTypeList.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => toggleItem(selectedTypes, type, setSelectedTypes)}
                className="w-4 h-4 accent-[#D91E2A] rounded"
              />
              <span className="font-medium">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Condition */}
      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 mb-2.5">
          গাড়ির অবস্থা
        </h3>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => (
            <label key={cond} className="flex items-center gap-2.5 text-sm text-[#0B192C] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedConditions.includes(cond)}
                onChange={() => toggleItem(selectedConditions, cond, setSelectedConditions)}
                className="w-4 h-4 accent-[#D91E2A] rounded"
              />
              <span className="font-medium">{cond === "New" ? "নতুন" : "রিকন্ডিশনড"}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-gradient-to-r from-[#0054A6] via-[#053A7A] to-[#062A53] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 right-[46%] w-16 h-full bg-[#D91E2A] -skew-x-12"
        />
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white transition-colors">
              হোম
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">গাড়ি কিনুন</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
            খুঁজে নিন আপনার পছন্দের গাড়ি
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            ব্র্যান্ড-নিউ থেকে রিকন্ডিশন্ড—আপনার পছন্দ ও বাজেট অনুযায়ী বেছে নিন সঠিক গাড়ি, সম্পূর্ণ
            কাগজপত্র ও নির্ভরযোগ্য কেনাকাটার অভিজ্ঞতাসহ।
          </p>
        </div>
      </section>

      {/* 2. Two-Column Layout (Sidebar + Grid) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Mobile filter toggle */}
          <div className="w-full lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-bold tracking-wide cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>{mobileFiltersOpen ? "ফিল্টার লুকান" : "গাড়ি ফিল্টার করুন"}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500">
              {filteredCars.length} টি গাড়ি পাওয়া গেছে
            </span>
          </div>

          {/* Left Filter Sidebar */}
          <aside
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } lg:block w-full lg:w-72 shrink-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] p-5`}
          >
            {filterSidebarContent}
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 w-full space-y-6">
            {/* Top Toolbar */}
            <div className="bg-[#F4F6F9] rounded-xl border border-[#E2E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#0B192C]">
                মোট {filteredCars.length} টির মধ্যে{" "}
                <span className="text-[#D91E2A]">{startIdx}–{endIdx}</span> টি দেখানো হচ্ছে
              </p>

              <div className="flex flex-wrap items-center gap-3">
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

            {/* Active Removable Filter Pills */}
            {activePills.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activePills.map((pill) => (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={pill.onRemove}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B192C] text-white text-xs font-semibold hover:bg-[#D91E2A] transition-colors cursor-pointer"
                  >
                    <span>{pill.label}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-bold text-[#D91E2A] hover:underline ml-1 cursor-pointer"
                >
                  সব মুছুন
                </button>
              </div>
            )}

            {/* Vehicle Grid / List */}
            {paginatedCars.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-12 text-center space-y-4">
                <h3 className="font-heading text-2xl font-bold text-[#0B192C]">
                  কোনো গাড়ি পাওয়া যায়নি
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  আরও গাড়ি দেখতে অনুগ্রহ করে কিছু ফিল্টার পরিবর্তন করুন বা সব রিসেট করুন।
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
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "flex flex-col gap-5"
                }
              >
                {paginatedCars.map((car) => (
                  <CarCard key={car.id} car={car} view={viewMode} showBuyNow />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav aria-label="পৃষ্ঠা ন্যাভিগেশন" className="flex items-center justify-center gap-2 pt-4">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => goToPage(pageNum)}
                      className={`w-10 h-10 rounded-lg font-heading font-bold text-sm transition-colors cursor-pointer ${active ? "bg-[#D91E2A] text-white shadow-xs" : "bg-[#F4F6F9] text-[#0B192C] border border-[#E2E8F0] hover:border-[#0B192C]"}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
                  className="px-4 h-10 rounded-lg bg-[#0B192C] disabled:bg-slate-200 disabled:text-slate-400 text-white font-heading font-bold text-xs tracking-wide hover:bg-[#D91E2A] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  পরবর্তী
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] border-t border-[#E2E8F0] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B192C]">আপনার পুরনো গাড়ি এক্সচেঞ্জ বা পছন্দের মডেল খুঁজছেন?</h2>
            <p className="text-sm text-slate-600 mt-1">ওয়াজিহা মোটরস-এর বিশেষজ্ঞ দলের মাধ্যমে আপনার পছন্দের গাড়িটি সহজেই সংগ্রহ করুন।</p>
          </div>
          <button type="button" onClick={() => openBookingModal({ mode: "trade-in" })} className="px-6 py-3 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide shadow-sm shrink-0 cursor-pointer transition-colors">
            বিশেষজ্ঞদের সাথে যোগাযোগ করুন
          </button>
        </div>
      </section>
    </div>
  );
}
