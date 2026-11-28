"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CARS } from "@/data/cars";
import type { CarCondition, TransmissionType, VehicleType } from "@/data/types";
import { CarCard } from "@/components/cards/CarCard";
import { useFixTurbo } from "@/context/FixTurboContext";

const BRANDS = ["Toyota", "BMW", "Honda", "Ford", "Mercedes", "Nissan"] as const;
const VEHICLE_TYPES: VehicleType[] = ["SUV", "Sedan", "Hatchback", "Truck", "Coupe"];
const CONDITIONS: CarCondition[] = ["New", "Refurbished"];
const TRANSMISSIONS: TransmissionType[] = ["Automatic", "Manual"];
const PAGE_SIZE = 9;

export function CarsListingClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openBookingModal } = useFixTurbo();

  const [selectedConditions, setSelectedConditions] = useState<CarCondition[]>(() => {
    const c = searchParams.get("condition") as CarCondition | null;
    return c && CONDITIONS.includes(c) ? [c] : [];
  });
  const [selectedTypes, setSelectedTypes] = useState<VehicleType[]>(() => {
    const t = searchParams.get("type") as VehicleType | null;
    return t && VEHICLE_TYPES.includes(t) ? [t] : [];
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const b = searchParams.get("brand");
    return b && BRANDS.includes(b as (typeof BRANDS)[number]) ? [b] : [];
  });
  const [selectedTransmissions, setSelectedTransmissions] = useState<TransmissionType[]>([]);
  const [maxMileage, setMaxMileage] = useState<string>("any");
  const [sortBy, setSortBy] = useState<"featured" | "year-desc" | "mileage-asc">("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = <T,>(arr: T[], item: T, setter: (v: T[]) => void) => {
    setCurrentPage(1);
    setter(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const resetAll = () => {
    setSelectedConditions([]);
    setSelectedTypes([]);
    setSelectedBrands([]);
    setSelectedTransmissions([]);
    setMaxMileage("any");
    setSortBy("featured");
    setCurrentPage(1);
    router.replace("/cars", { scroll: false });
  };

  const filteredCars = useMemo(() => {
    let list = CARS.filter((car) => {
      if (selectedConditions.length > 0 && !selectedConditions.includes(car.condition)) return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(car.vehicleType)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(car.make)) return false;
      if (selectedTransmissions.length > 0 && !selectedTransmissions.includes(car.transmission)) {
        return false;
      }
      if (maxMileage !== "any" && car.mileage > Number(maxMileage)) return false;
      return true;
    });

    if (sortBy === "year-desc") {
      list = [...list].sort((a, b) => b.year - a.year);
    } else if (sortBy === "mileage-asc") {
      list = [...list].sort((a, b) => a.mileage - b.mileage);
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [
    selectedConditions,
    selectedTypes,
    selectedBrands,
    selectedTransmissions,
    maxMileage,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredCars.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCars = filteredCars.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const startIdx = filteredCars.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endIdx = Math.min(safePage * PAGE_SIZE, filteredCars.length);

  // Active removable pills
  const activePills: { key: string; label: string; onRemove: () => void }[] = [
    ...selectedConditions.map((c) => ({
      key: `cond-${c}`,
      label: c,
      onRemove: () => toggleItem(selectedConditions, c, setSelectedConditions),
    })),
    ...selectedTypes.map((t) => ({
      key: `type-${t}`,
      label: t,
      onRemove: () => toggleItem(selectedTypes, t, setSelectedTypes),
    })),
    ...selectedBrands.map((b) => ({
      key: `brand-${b}`,
      label: b,
      onRemove: () => toggleItem(selectedBrands, b, setSelectedBrands),
    })),
    ...selectedTransmissions.map((tr) => ({
      key: `tr-${tr}`,
      label: tr,
      onRemove: () => toggleItem(selectedTransmissions, tr, setSelectedTransmissions),
    })),
    ...(maxMileage !== "any"
      ? [
          {
            key: "mileage",
            label: `Under ${Number(maxMileage).toLocaleString()} mi`,
            onRemove: () => setMaxMileage("any"),
          },
        ]
      : []),
  ];

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <h2 className="font-heading text-lg font-extrabold uppercase text-[#0B192C]">Filters</h2>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Condition */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Condition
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
              <span className="font-medium">{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Vehicle Type */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Vehicle Type
        </h3>
        <div className="space-y-2">
          {VEHICLE_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2.5 text-sm text-[#0B192C] cursor-pointer">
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

      {/* Brand */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Brand
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {BRANDS.map((brand) => (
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

      {/* Mileage & Transmission */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Transmission
          </h3>
          <div className="space-y-2">
            {TRANSMISSIONS.map((tr) => (
              <label key={tr} className="flex items-center gap-2.5 text-sm text-[#0B192C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedTransmissions.includes(tr)}
                  onChange={() => toggleItem(selectedTransmissions, tr, setSelectedTransmissions)}
                  className="w-4 h-4 accent-[#D91E2A] rounded"
                />
                <span className="font-medium">{tr}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="cars-mileage-filter" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Mileage Limit
          </label>
          <select
            id="cars-mileage-filter"
            value={maxMileage}
            onChange={(e) => {
              setCurrentPage(1);
              setMaxMileage(e.target.value);
            }}
            className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
          >
            <option value="any">Any Mileage</option>
            <option value="100">Brand New (Under 100 mi)</option>
            <option value="15000">Under 15,000 mi</option>
            <option value="30000">Under 30,000 mi</option>
            <option value="50000">Under 50,000 mi</option>
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/2 bg-[#142640] [clip-path:polygon(25%_0,100%_0,100%_100%,0%_100%)]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 right-[46%] w-16 h-full bg-[#D91E2A] -skew-x-12"
        />
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">Buy Cars</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
            Cars for Sale
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Explore factory-new models and 180-point master-certified refurbished vehicles backed by
            transparent inspection reports and instant online reservation.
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-bold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D91E2A]" aria-hidden="true" />
              <span>{mobileFiltersOpen ? "Hide Filters" : "Filter Vehicles"}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500">
              {filteredCars.length} vehicles found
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
                Showing <span className="text-[#D91E2A]">{startIdx}–{endIdx}</span> of{" "}
                <span>{filteredCars.length}</span> results
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="cars-sort" className="text-xs font-bold uppercase text-slate-500">
                    Sort By:
                  </label>
                  <select
                    id="cars-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                  >
                    <option value="featured">Featured</option>
                    <option value="year-desc">Newest Model Year</option>
                    <option value="mileage-asc">Lowest Mileage</option>
                  </select>
                </div>

                <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
                  <button
                    type="button"
                    aria-label="Grid view"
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
                    aria-label="List view"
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
                  Clear all
                </button>
              </div>
            )}

            {/* Vehicle Grid / List */}
            {paginatedCars.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-12 text-center space-y-4">
                <h3 className="font-heading text-2xl font-bold uppercase text-[#0B192C]">
                  No Matching Vehicles
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try widening your price slider or clearing some filters to view more available cars.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-5 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Reset All Filters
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

            {/* Interactive Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Vehicle pagination" className="flex items-center justify-center gap-2 pt-4">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-lg font-heading font-bold text-sm transition-colors cursor-pointer ${
                        active
                          ? "bg-[#D91E2A] text-white shadow-xs"
                          : "bg-[#F4F6F9] text-[#0B192C] border border-[#E2E8F0] hover:border-[#0B192C]"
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
                  className="px-4 h-10 rounded-lg bg-[#0B192C] disabled:bg-slate-200 disabled:text-slate-400 text-white font-heading font-bold text-xs uppercase tracking-wider hover:bg-[#D91E2A] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      {/* 3. Bottom Trade-In Banner */}
      <section className="bg-[#F4F6F9] border-t border-[#E2E8F0] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold uppercase text-[#0B192C]">
              Want to trade in your car or can&apos;t find what you need?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Get an instant FixTurbo appraisal or let our sourcing team locate your exact spec.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal({ mode: "trade-in" })}
            className="px-6 py-3 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-sm shrink-0 cursor-pointer transition-colors"
          >
            Contact Our Experts
          </button>
        </div>
      </section>
    </div>
  );
}
