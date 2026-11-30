"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Car, Cog, Search, Wrench } from "lucide-react";
import { OilBottleIcon } from "@/components/icons/OilBottleIcon";
import { CustomSelect } from "@/components/ui/CustomSelect";

import type { StoreBrand, StoreCategory } from "@/data/types";

type SearchTab = "cars" | "parts" | "accessories" | "services";

interface HomeSearchWidgetProps {
  brands?: StoreBrand[];
  categories?: StoreCategory[];
}

export function HomeSearchWidget({ brands = [], categories = [] }: HomeSearchWidgetProps) {
  const carMakesList =
    brands.length > 0
      ? Array.from(
          new Set(
            brands
              .filter((b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All"))
              .map((b) => b.name)
          )
        )
      : ["Toyota", "BMW", "Honda", "Ford", "Mercedes", "Nissan"];

  const partCategoryList =
    categories.length > 0
      ? categories.filter((c) => c.active && c.vertical === "Parts").map((c) => c.name)
      : ["Brakes & Rotors", "Wheels & Tires", "Headlights & Lighting", "Fluids & Chemicals", "Suspension", "Interiors"];

  const accCategoryList =
    categories.length > 0
      ? categories.filter((c) => c.active && c.vertical === "Accessories").map((c) => c.name)
      : ["Interiors", "Headlights & Lighting", "Wheels & Tires"];
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("cars");

  // Buy Cars state: Car Type (Commercial / Passenger), Brand, Condition
  const [carCategoryType, setCarCategoryType] = useState("");
  const [carMake, setCarMake] = useState("");
  const [carCondition, setCarCondition] = useState("");

  // Shop Parts state
  const [partCategory, setPartCategory] = useState("");
  const [partMake, setPartMake] = useState("");
  const [partKeyword, setPartKeyword] = useState("");

  // Accessories state
  const [accCategory, setAccCategory] = useState("");
  const [accKeyword, setAccKeyword] = useState("");

  // Book Service state
  const [serviceCategory, setServiceCategory] = useState("");
  const [serviceVehicle, setServiceVehicle] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === "cars") {
      const params = new URLSearchParams();
      if (carCategoryType === "Commercial") params.set("usage", "Commercial");
      if (carCategoryType === "Passenger") params.set("usage", "Passenger");
      if (carMake) params.set("brand", carMake);
      if (carCondition) params.set("condition", carCondition);
      const q = params.toString();
      router.push(q ? `/cars?${q}` : "/cars");
    } else if (activeTab === "parts") {
      const params = new URLSearchParams();
      if (partCategory) params.set("category", partCategory);
      if (partMake) params.set("make", partMake);
      if (partKeyword.trim()) params.set("q", partKeyword.trim());
      const q = params.toString();
      router.push(q ? `/parts?${q}` : "/parts");
    } else if (activeTab === "accessories") {
      const params = new URLSearchParams();
      if (accCategory) params.set("category", accCategory);
      if (accKeyword.trim()) params.set("q", accKeyword.trim());
      const q = params.toString();
      router.push(q ? `/accessories?${q}` : "/accessories");
    } else {
      const params = new URLSearchParams();
      if (serviceCategory) params.set("category", serviceCategory);
      if (serviceVehicle) params.set("vehicle", serviceVehicle);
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
            { id: "cars" as const, label: "গাড়ি কিনুন", Icon: Car },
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
                  <option value="Commercial">কমার্শিয়াল (Commercial)</option>
                  <option value="Passenger">প্যাসেঞ্জার (Passenger)</option>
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
                  <option value="Refurbished">পরীক্ষিত রিকন্ডিশনড</option>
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
                <label htmlFor="home-part-make" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  গাড়ির ব্র্যান্ড
                </label>
                <CustomSelect
                  id="home-part-make"
                  value={partMake}
                  onChange={(e) => setPartMake(e.target.value)}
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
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
              <div>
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
                  <option value="Car Wash">কার ওয়াশ</option>
                  <option value="Detailing & Wax">ডিটেইলিং ও ওয়াক্স</option>
                  <option value="Mechanical Service">মেকানিক্যাল সার্ভিস</option>
                  <option value="Value Combos">সাশ্রয়ী কম্বো</option>
                </CustomSelect>
              </div>

              <div>
                <label htmlFor="home-srv-vehicle" className="block text-[11px] font-bold text-slate-500 leading-none mb-1.5">
                  গাড়ির ক্যাটাগরি
                </label>
                <CustomSelect
                  id="home-srv-vehicle"
                  value={serviceVehicle}
                  onChange={(e) => setServiceVehicle(e.target.value)}
                  className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">যেকোনো গাড়ি</option>
                  <option value="Sedan">সেডান / ক্যুপ</option>
                  <option value="SUV">এসইউভি / ক্রসওভার</option>
                  <option value="Truck">পিকআপ ট্রাক / ভ্যান</option>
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
