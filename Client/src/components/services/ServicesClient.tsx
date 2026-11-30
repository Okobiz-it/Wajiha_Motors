"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { AutoService, ServiceCategory } from "@/data/types";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";

type CategoryTab = "All Packages" | ServiceCategory;

const TABS: { id: CategoryTab; label: string }[] = [
  { id: "All Packages", label: "সকল প্যাকেজ" },
  { id: "Car Wash", label: "কার ওয়াশ" },
  { id: "Detailing & Wax", label: "ডিটেইলিং ও ওয়াক্স" },
  { id: "Mechanical Service", label: "মেকানিক্যাল সার্ভিস" },
  { id: "Value Combos", label: "সাশ্রয়ী কম্বো" },
];

const VEHICLE_FILTERS = [
  { id: "", label: "সব গাড়ি" },
  { id: "Sedan", label: "Sedan" },
  { id: "SUV", label: "SUV" },
  { id: "Truck", label: "Truck" },
];

export function ServicesClient({ services = [] }: { services?: AutoService[] }) {
  const searchParams = useSearchParams();
  return <ServicesInner key={searchParams.toString()} services={services} />;
}

function ServicesInner({ services = [] }: { services?: AutoService[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<CategoryTab>(() => {
    const cat = searchParams.get("category") as ServiceCategory | null;
    return cat || "All Packages";
  });
  const [selectedVehicle, setSelectedVehicle] = useState<string>(
    () => searchParams.get("vehicle") || ""
  );

  const resetFilters = () => {
    setActiveTab("All Packages");
    setSelectedVehicle("");
    router.replace("/services", { scroll: false });
  };

  const filteredServices = useMemo(() => {
    return services.filter((srv) => {
      if (
        activeTab !== "All Packages" &&
        srv.category.toLowerCase() !== activeTab.toLowerCase()
      ) {
        return false;
      }
      if (selectedVehicle) {
        const supported = srv.supportedVehicles?.length
          ? srv.supportedVehicles
          : ["Sedan", "SUV", "Truck"];
        if (!supported.some((v) => v.toLowerCase() === selectedVehicle.toLowerCase())) {
          return false;
        }
      }
      return true;
    });
  }, [services, activeTab, selectedVehicle]);

  return (
    <div className="bg-white">
      <PageHeroBanner
        breadcrumb="অটো সার্ভিস"
        eyebrow="সার্টিফাইড সার্ভিস বে ও সাশ্রয়ী কম্বো"
        title="গাড়ির যত্নে নির্ভরযোগ্য সার্ভিসিং"
        description="নিয়মিত গাড়ি পরিচর্যা, ফোম ওয়াশ থেকে শুরু করে পূর্ণাঙ্গ মেকানিক্যাল সার্ভিসিং—দক্ষ টেকনিশিয়ান ও নির্ভরযোগ্য যত্নে নিশ্চিত করুন আপনার গাড়ির সুরক্ষা।"
      />

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="সার্ভিস প্যাকেজের ধরন"
              className="flex flex-wrap items-center gap-2"
            >
              {TABS.map((tab) => {
                const active = activeTab.toLowerCase() === tab.id.toLowerCase();
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 rounded-[4px] font-heading font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer ${
                      active
                        ? "bg-[#D91E2A] text-white shadow-xs"
                        : "bg-[#F4F6F9] text-[#0B192C] border border-[#E2E8F0] hover:border-[#0B192C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold tracking-wide text-slate-500 tabular-nums shrink-0">
              মোট <span className="text-[#0B192C] font-bold">{filteredServices.length}</span> টি
              প্যাকেজ দেখানো হচ্ছে
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-500">গাড়ির ক্যাটাগরি:</span>
              {VEHICLE_FILTERS.map((vf) => {
                const active = selectedVehicle.toLowerCase() === vf.id.toLowerCase();
                return (
                  <button
                    key={vf.id || "all"}
                    type="button"
                    onClick={() => setSelectedVehicle(vf.id)}
                    className={`px-3 py-1 rounded-[4px] font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0054A6] text-white"
                        : "bg-[#F4F6F9] text-[#062A53] border border-[#DCE3EC] hover:border-[#0054A6]"
                    }`}
                  >
                    {vf.label}
                  </button>
                );
              })}
            </div>

            {(activeTab !== "All Packages" || selectedVehicle) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ফিল্টার রিসেট করুন</span>
              </button>
            )}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-12 text-center space-y-3">
            <p className="font-heading text-lg font-bold text-[#062A53]">
              নির্বাচিত ফিল্টারে কোনো সার্ভিস প্যাকেজ পাওয়া যায়নি
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-[4px] bg-[#0054A6] text-white text-xs font-bold cursor-pointer"
            >
              সকল সার্ভিস দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
