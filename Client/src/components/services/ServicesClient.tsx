"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { AutoService, StoreCategory } from "@/data/types";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PageHeroBanner } from "@/components/layout/PageHeroBanner";

const CATEGORY_LABELS: Record<string, string> = {
  "Car Wash": "কার ওয়াশ",
  "Detailing & Wax": "ডিটেইলিং ও ওয়াক্স",
  "Mechanical Service": "মেকানিক্যাল সার্ভিস",
  "Value Combos": "সাশ্রয়ী কম্বো",
};

interface ServicesClientProps {
  services?: AutoService[];
  categories?: StoreCategory[];
}

export function ServicesClient(props: ServicesClientProps) {
  const searchParams = useSearchParams();
  return <ServicesInner key={searchParams.toString()} {...props} />;
}

function ServicesInner({ services = [], categories = [] }: ServicesClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<string>(
    () => searchParams.get("category") || "All Packages"
  );

  const tabs = useMemo(() => {
    const fromAdmin = categories
      .filter((c) => c.active && c.vertical === "Services")
      .map((c) => c.name);
    const fromServices = services.map((s) => s.category);
    const uniqueNames = Array.from(new Set([...fromAdmin, ...fromServices].filter(Boolean)));
    return [
      { id: "All Packages", label: "সকল প্যাকেজ" },
      ...uniqueNames.map((name) => ({
        id: name,
        label: CATEGORY_LABELS[name] || name,
      })),
    ];
  }, [categories, services]);

  const resetFilters = () => {
    setActiveTab("All Packages");
    router.replace("/services", { scroll: false });
  };

  const filteredServices = useMemo(() => {
    if (activeTab === "All Packages") return services;
    return services.filter((srv) => srv.category.toLowerCase() === activeTab.toLowerCase());
  }, [services, activeTab]);

  return (
    <div className="bg-white">
      <PageHeroBanner
        breadcrumb="অটো সার্ভিস"
        eyebrow="সার্টিফাইড সার্ভিস বে ও সাশ্রয়ী কম্বো"
        title="গাড়ির যত্নে নির্ভরযোগ্য সার্ভিসিং"
        description="নিয়মিত গাড়ি পরিচর্যা, ফোম ওয়াশ থেকে শুরু করে পূর্ণাঙ্গ মেকানিক্যাল সার্ভিসিং—দক্ষ টেকনিশিয়ান ও নির্ভরযোগ্য যত্নে নিশ্চিত করুন আপনার গাড়ির সুরক্ষা।"
      />

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
          <div
            role="tablist"
            aria-label="সার্ভিস প্যাকেজের ধরন"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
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

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-slate-500">
              মোট {filteredServices.length} টি প্যাকেজ দেখানো হচ্ছে
            </span>
            {activeTab !== "All Packages" && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#D91E2A] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>রিসেট</span>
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
