"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Car as CarIcon, Cog, Search, Wrench } from "lucide-react";
import type { AutoService, Car, CarPart, StoreBrand, StoreCategory } from "@/data/types";
import { OilBottleIcon } from "@/components/icons/OilBottleIcon";
import { CustomSelect } from "@/components/ui/CustomSelect";

type SearchTab = "cars" | "parts" | "accessories" | "services";

interface HomeSearchWidgetProps {
  brands?: StoreBrand[];
  categories?: StoreCategory[];
  cars?: Car[];
  parts?: CarPart[];
  accessories?: CarPart[];
  services?: AutoService[];
}

export function HomeSearchWidget({
  brands = [],
  categories = [],
  cars = [],
  parts = [],
  accessories = [],
  services = [],
}: HomeSearchWidgetProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("cars");

  // Buy Cars state
  const [carCategoryType, setCarCategoryType] = useState("");
  const [carMake, setCarMake] = useState("");
  const [carCondition, setCarCondition] = useState("");

  // Shop Parts state
  const [partCategory, setPartCategory] = useState("");
  const [partBrand, setPartBrand] = useState("");
  const [partKeyword, setPartKeyword] = useState("");

  // Accessories state
  const [accCategory, setAccCategory] = useState("");
  const [accBrand, setAccBrand] = useState("");
  const [accKeyword, setAccKeyword] = useState("");

  // Book Service state
  const [serviceCategory, setServiceCategory] = useState("");

  const carCategoryList = useMemo(() => {
    const fromCats = categories.filter((c) => c.active && c.vertical === "Cars").map((c) => c.name);
    const fromCars = cars.map((c) => c.usageType || (c.vehicleType === "Truck" ? "Commercial" : "Passenger"));
    const merged = Array.from(new Set([...fromCats, ...fromCars].filter(Boolean)));
    return merged.length > 0 ? merged : ["Passenger", "Commercial"];
  }, [categories, cars]);

  const carMakesList = useMemo(() => {
    const fromCars = cars.map((c) => c.make);
    const fromBrands = brands
      .filter((b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All"))
      .map((b) => b.name);
    const seen = new Map<string, string>();
    for (const m of [...fromCars, ...fromBrands]) {
      const k = m.trim().toLowerCase();
      if (k && !seen.has(k)) seen.set(k, m.trim());
    }
    return Array.from(seen.values());
  }, [brands, cars]);

  const partBrandList = useMemo(() => {
    const fromBrands = brands
      .filter((b) => b.active && (b.type === "Parts" || b.type === "Vehicles & Parts" || b.type === "All"))
      .map((b) => b.name);
    const fromParts = parts.map((p) => p.brand);
    const seen = new Map<string, string>();
    for (const m of [...fromBrands, ...fromParts]) {
      const k = m.trim().toLowerCase();
      if (k && !seen.has(k)) seen.set(k, m.trim());
    }
    return Array.from(seen.values());
  }, [brands, parts]);

  const accBrandList = useMemo(() => {
    const fromBrands = brands
      .filter((b) => b.active && (b.type === "Accessories" || b.type === "All"))
      .map((b) => b.name);
    const fromAcc = accessories.map((a) => a.brand);
    const seen = new Map<string, string>();
    for (const m of [...fromBrands, ...fromAcc]) {
      const k = m.trim().toLowerCase();
      if (k && !seen.has(k)) seen.set(k, m.trim());
    }
    return Array.from(seen.values());
  }, [brands, accessories]);

  const partCategoryList = useMemo(() => {
    const fromCats = categories.filter((c) => c.active && c.vertical === "Parts").map((c) => c.name);
    const fromParts = parts.map((p) => p.category);
    return Array.from(new Set([...fromCats, ...fromParts].filter(Boolean)));
  }, [categories, parts]);

  const accCategoryList = useMemo(() => {
    const fromCats = categories.filter((c) => c.active && c.vertical === "Accessories").map((c) => c.name);
    const fromAcc = accessories.map((a) => a.category);
    return Array.from(new Set([...fromCats, ...fromAcc].filter(Boolean)));
  }, [categories, accessories]);

  const serviceCategoryList = useMemo(() => {
    const fromCats = categories.filter((c) => c.active && c.vertical === "Services").map((c) => c.name);
    const fromSrv = services.map((s) => s.category);
    return Array.from(new Set([...fromCats, ...fromSrv].filter(Boolean)));
  }, [categories, services]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === "cars") {
      const params = new URLSearchParams();
      if (carCategoryType) params.set("usage", carCategoryType);
      if (carMake) params.set("brand", carMake);
      if (carCondition) params.set("condition", carCondition);
      const q = params.toString();
      router.push(q ? `/cars?${q}` : "/cars");
    } else if (activeTab === "parts") {
      const params = new URLSearchParams();
      if (partCategory) params.set("category", partCategory);
      if (partBrand) params.set("brand", partBrand);
      if (partKeyword.trim()) params.set("q", partKeyword.trim());
      const q = params.toString();
      router.push(q ? `/parts?${q}` : "/parts");
    } else if (activeTab === "accessories") {
      const params = new URLSearchParams();
      if (accCategory) params.set("category", accCategory);
      if (accBrand) params.set("brand", accBrand);
      if (accKeyword.trim()) params.set("q", accKeyword.trim());
      const q = params.toString();
      router.push(q ? `/accessories?${q}` : "/accessories");
    } else {
      const params = new URLSearchParams();
      if (serviceCategory) params.set("category", serviceCategory);
      const q = params.toString();
      router.push(q ? `/services?${q}` : "/services");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-5 relative z-20"
    >
      <div className="bg-white rounded-[4px] shadow-lg border border-[#DCE3EC] overflow-visible">
        <div
          role="tablist"
          aria-label="ওয়াজিহা মোটরস অনুসন্ধান বিভাগ"
          className="grid grid-cols-2 sm:grid-cols-4 bg-[#F4F6F9] border-b border-[#E2E8F0]"
        >
          {[
            { id: "cars" as const, label: "গাড়ি কিনুন", Icon: CarIcon },
            { id: "parts" as const, label: "পার্টস কিনুন", Icon: Cog },
            { id: "accessories" as const, label: "অ্যাক্সেসরিজ", Icon: OilBottleIcon },
            { id: "services" as const, label: "সার্ভিস বুকিং", Icon: Wrench },
          ].map(({ id, label, Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`py-3.5 px-3 sm:px-5 flex items-center justify-center gap-2 font-heading font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer border-b-2 ${
                  selected
                    ? "bg-white text-[#0054A6] border-[#0054A6]"
                    : "text-[#062A53] border-transparent hover:text-[#0054A6]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          {activeTab === "cars" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <div>
                <label htmlFor="home-car-type" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  গাড়ির ধরন
                </label>
                <CustomSelect
                  id="home-car-type"
                  value={carCategoryType}
                  onChange={(e) => setCarCategoryType(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল ধরন</option>
                  {carCategoryList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "Passenger"
                        ? "প্যাসেঞ্জার (Passenger)"
                        : cat === "Commercial"
                          ? "কমার্শিয়াল (Commercial)"
                          : cat}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-car-make" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  ব্র্যান্ড / মেক
                </label>
                <CustomSelect
                  id="home-car-make"
                  value={carMake}
                  onChange={(e) => setCarMake(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল ব্র্যান্ড</option>
                  {carMakesList.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-car-condition" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  গাড়ির কন্ডিশন
                </label>
                <CustomSelect
                  id="home-car-condition"
                  value={carCondition}
                  onChange={(e) => setCarCondition(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">নতুন ও রিকন্ডিশনড</option>
                  <option value="New">নতুন গাড়ি</option>
                  <option value="Refurbished">রিকন্ডিশনড</option>
                </CustomSelect>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-[44px] px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>অনুসন্ধান করুন</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "parts" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <div>
                <label htmlFor="home-part-cat" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  পার্টসের ক্যাটাগরি
                </label>
                <CustomSelect
                  id="home-part-cat"
                  value={partCategory}
                  onChange={(e) => setPartCategory(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল ক্যাটাগরি</option>
                  {partCategoryList.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-part-brand" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  পার্টসের ব্র্যান্ড
                </label>
                <CustomSelect
                  id="home-part-brand"
                  value={partBrand}
                  onChange={(e) => setPartBrand(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল ব্র্যান্ড</option>
                  {partBrandList.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-part-q" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  পার্টসের নাম / কীওয়ার্ড
                </label>
                <input
                  id="home-part-q"
                  type="text"
                  value={partKeyword}
                  onChange={(e) => setPartKeyword(e.target.value)}
                  placeholder="যেমন: Brembo, অয়েল, LED..."
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-[44px] px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>অনুসন্ধান করুন</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "accessories" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <div>
                <label htmlFor="home-acc-cat" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  অ্যাক্সেসরিজ ক্যাটাগরি
                </label>
                <CustomSelect
                  id="home-acc-cat"
                  value={accCategory}
                  onChange={(e) => setAccCategory(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল অ্যাক্সেসরিজ</option>
                  {accCategoryList.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-acc-brand" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  অ্যাক্সেসরিজ ব্র্যান্ড
                </label>
                <CustomSelect
                  id="home-acc-brand"
                  value={accBrand}
                  onChange={(e) => setAccBrand(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল ব্র্যান্ড</option>
                  {accBrandList.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-acc-q" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  অ্যাক্সেসরিজের নাম
                </label>
                <input
                  id="home-acc-q"
                  type="text"
                  value={accKeyword}
                  onChange={(e) => setAccKeyword(e.target.value)}
                  placeholder="যেমন: ড্যাশক্যাম, ফ্লোর ম্যাট, সিট কভার..."
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-[44px] px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>অনুসন্ধান করুন</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "services" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="sm:col-span-2">
                <label htmlFor="home-srv-cat" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  সার্ভিসের ধরন
                </label>
                <CustomSelect
                  id="home-srv-cat"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">সকল প্যাকেজ</option>
                  {serviceCategoryList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </CustomSelect>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full h-[44px] px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>অনুসন্ধান করুন</span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </motion.div>
  );
}
