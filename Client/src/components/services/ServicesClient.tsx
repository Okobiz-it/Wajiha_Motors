"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AUTO_SERVICES } from "@/data/services";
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

export function ServicesClient({ services = AUTO_SERVICES }: { services?: AutoService[] }) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<CategoryTab>(() => {
    const cat = searchParams.get("category") as ServiceCategory | null;
    return cat && TABS.some((t) => t.id === cat) ? cat : "All Packages";
  });

  const filteredServices =
    activeTab === "All Packages"
      ? services
      : services.filter((srv) => srv.category === activeTab);

  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
      <PageHeroBanner
        breadcrumb="অটো সার্ভিস"
        eyebrow="সার্টিফাইড সার্ভিস বে ও সাশ্রয়ী কম্বো"
        title="গাড়ির যত্নে নির্ভরযোগ্য সার্ভিসিং"
        description="নিয়মিত গাড়ি পরিচর্যা, ফোম ওয়াশ থেকে শুরু করে পূর্ণাঙ্গ মেকানিক্যাল সার্ভিসিং—দক্ষ টেকনিশিয়ান ও স্বচ্ছ মূল্যনীতিতে নিশ্চিত করুন আপনার গাড়ির সঠিক যত্ন।"
      />

      {/* 2. Category Tabs & Service Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
          <div
            role="tablist"
            aria-label="সার্ভিস প্যাকেজের ধরন"
            className="flex flex-wrap items-center gap-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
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

          <p className="text-xs font-semibold tracking-wide text-slate-500 tabular-nums">
            মোট <span className="text-[#0B192C] font-bold">{filteredServices.length}</span> টি
            প্যাকেজ দেখানো হচ্ছে
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((srv) => (
            <ServiceCard key={srv.id} service={srv} />
          ))}
        </div>
      </section>
    </div>
  );
}
