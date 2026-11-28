"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Car, Cog, Search, Wrench } from "lucide-react";

type SearchTab = "cars" | "parts" | "services";

export function HomeSearchWidget() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("cars");

  // Buy Cars state
  const [carMake, setCarMake] = useState("");
  const [carCondition, setCarCondition] = useState("");
  const [carBodyType, setCarBodyType] = useState("");

  // Shop Parts state
  const [partCategory, setPartCategory] = useState("");
  const [partMake, setPartMake] = useState("");
  const [partKeyword, setPartKeyword] = useState("");

  // Book Service state
  const [serviceCategory, setServiceCategory] = useState("");
  const [serviceVehicle, setServiceVehicle] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === "cars") {
      const params = new URLSearchParams();
      if (carMake) params.set("brand", carMake);
      if (carCondition) params.set("condition", carCondition);
      if (carBodyType) params.set("type", carBodyType);
      const q = params.toString();
      router.push(q ? `/cars?${q}` : "/cars");
    } else if (activeTab === "parts") {
      const params = new URLSearchParams();
      if (partCategory) params.set("category", partCategory);
      if (partMake) params.set("make", partMake);
      if (partKeyword.trim()) params.set("q", partKeyword.trim());
      const q = params.toString();
      router.push(q ? `/parts?${q}` : "/parts");
    } else {
      const params = new URLSearchParams();
      if (serviceCategory) params.set("category", serviceCategory);
      if (serviceVehicle) params.set("vehicle", serviceVehicle);
      const q = params.toString();
      router.push(q ? `/services?${q}` : "/services");
    }
  };

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 relative z-20">
      <div className="bg-white rounded-2xl shadow-xl border border-[#E2E8F0] overflow-hidden">
        {/* Tabs */}
        <div role="tablist" aria-label="Search FixTurbo verticals" className="grid grid-cols-3 bg-[#F4F6F9] border-b border-[#E2E8F0]">
          {[
            { id: "cars" as const, label: "Buy Cars", Icon: Car },
            { id: "parts" as const, label: "Shop Parts", Icon: Cog },
            { id: "services" as const, label: "Book Service", Icon: Wrench },
          ].map(({ id, label, Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`py-3.5 px-3 sm:px-6 flex items-center justify-center gap-2 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border-b-2 ${
                  selected
                    ? "bg-white text-[#D91E2A] border-[#D91E2A]"
                    : "text-[#0B192C] border-transparent hover:text-[#D91E2A]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Search Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          {activeTab === "cars" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label htmlFor="home-car-make" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Make / Brand
                </label>
                <select
                  id="home-car-make"
                  value={carMake}
                  onChange={(e) => setCarMake(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">All Makes</option>
                  <option value="Toyota">Toyota</option>
                  <option value="BMW">BMW</option>
                  <option value="Honda">Honda</option>
                  <option value="Ford">Ford</option>
                  <option value="Mercedes">Mercedes</option>
                  <option value="Nissan">Nissan</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-car-condition" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Condition
                </label>
                <select
                  id="home-car-condition"
                  value={carCondition}
                  onChange={(e) => setCarCondition(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">New &amp; Refurbished</option>
                  <option value="New">New Vehicles</option>
                  <option value="Refurbished">Certified Refurbished</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-car-type" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Body Type
                </label>
                <select
                  id="home-car-type"
                  value={carBodyType}
                  onChange={(e) => setCarBodyType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">All Body Types</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Truck">Truck</option>
                  <option value="Coupe">Coupe</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Search Now</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "parts" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label htmlFor="home-part-cat" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Part Category
                </label>
                <select
                  id="home-part-cat"
                  value={partCategory}
                  onChange={(e) => setPartCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">All Categories</option>
                  <option value="Brakes & Rotors">Brakes &amp; Rotors</option>
                  <option value="Wheels & Tires">Wheels &amp; Tires</option>
                  <option value="Headlights & Lighting">Headlights &amp; Lighting</option>
                  <option value="Fluids & Chemicals">Fluids &amp; Chemicals</option>
                  <option value="Suspension">Suspension</option>
                  <option value="Interiors">Interiors</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-part-make" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Vehicle Make
                </label>
                <select
                  id="home-part-make"
                  value={partMake}
                  onChange={(e) => setPartMake(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">All Makes</option>
                  <option value="Toyota">Toyota</option>
                  <option value="BMW">BMW</option>
                  <option value="Honda">Honda</option>
                  <option value="Ford">Ford</option>
                  <option value="Mercedes">Mercedes</option>
                  <option value="Nissan">Nissan</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-part-q" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Keyword / Part Name
                </label>
                <input
                  id="home-part-q"
                  type="text"
                  value={partKeyword}
                  onChange={(e) => setPartKeyword(e.target.value)}
                  placeholder="e.g. Brembo, Oil, LED..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Search Now</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "services" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="home-srv-cat" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Service Type
                </label>
                <select
                  id="home-srv-cat"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">All Packages</option>
                  <option value="Car Wash">Car Wash</option>
                  <option value="Detailing & Wax">Detailing &amp; Wax</option>
                  <option value="Mechanical Service">Mechanical Service</option>
                  <option value="Value Combos">Value Combos</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-srv-vehicle" className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Vehicle Size
                </label>
                <select
                  id="home-srv-vehicle"
                  value={serviceVehicle}
                  onChange={(e) => setServiceVehicle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-sm font-medium text-[#0B192C] focus:outline-none focus:border-[#D91E2A]"
                >
                  <option value="">Any Vehicle Type</option>
                  <option value="Sedan">Sedan / Coupe</option>
                  <option value="SUV">SUV / Crossover</option>
                  <option value="Truck">Pickup Truck / Van</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Search Now</span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
