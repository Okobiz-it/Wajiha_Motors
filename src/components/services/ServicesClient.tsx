"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Award,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { AUTO_SERVICES } from "@/data/services";
import type { ServiceCategory } from "@/data/types";
import { ServiceCard } from "@/components/cards/ServiceCard";

type CategoryTab = "All Packages" | ServiceCategory;

const TABS: CategoryTab[] = [
  "All Packages",
  "Car Wash",
  "Detailing & Wax",
  "Mechanical Service",
  "Value Combos",
];

export function ServicesClient() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<CategoryTab>(() => {
    const cat = searchParams.get("category") as ServiceCategory | null;
    return cat && TABS.includes(cat) ? cat : "All Packages";
  });

  const filteredServices =
    activeTab === "All Packages"
      ? AUTO_SERVICES
      : AUTO_SERVICES.filter((srv) => srv.category === activeTab);

  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        <Image
          src="https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80"
          alt="FixTurbo certified mechanics and detailing bay"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#0B192C]/88 to-[#0B192C]/65"
        />
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-white font-semibold">Auto Services</span>
          </nav>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-[#D91E2A] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Certified Bays &amp; Value Bundles</span>
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
            Car Care &amp; Combos
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-2xl leading-relaxed">
            From 30-minute foam washes to full-synthetic mechanical overhauls and bundled Wash &amp;
            Service combos — transparent upfront Taka pricing with instant bay inquiry.
          </p>
        </div>
      </section>

      {/* 2. Category Tabs & 3. Service Pricing Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
          <div
            role="tablist"
            aria-label="Service package categories"
            className="flex flex-wrap items-center gap-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 rounded-[4px] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#D91E2A] text-white shadow-xs"
                      : "bg-[#F4F6F9] text-[#0B192C] border border-[#E2E8F0] hover:border-[#0B192C]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 tabular-nums">
            Showing <span className="text-[#0B192C] font-bold">{filteredServices.length}</span>{" "}
            certified packages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((srv) => (
            <ServiceCard key={srv.id} service={srv} />
          ))}
        </div>
      </section>

      {/* 4. Why Service With Us Strip */}
      <section className="bg-[#0B192C] text-white py-14 border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "ASE Master Certified Mechanics",
              desc: "Every mechanical and combo bay is led by factory-trained diagnostic engineers.",
              tag: "24+ Years Experience",
              Icon: Wrench,
            },
            {
              title: "Genuine OEM Parts Guarantee",
              desc: "We install only factory-approved filters, Mobil 1 synthetics, and OEM fluids.",
              tag: "100% Authentic",
              Icon: ShieldCheck,
            },
            {
              title: "12-Month Satisfaction Warranty",
              desc: "All mechanical work and detailing treatments carry our ironclad service guarantee.",
              tag: "Zero Hidden Fees",
              Icon: Award,
            },
          ].map(({ title, desc, tag, Icon }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-6 rounded-[4px] bg-[#142640] border border-white/10"
            >
              <div className="w-12 h-12 rounded-[4px] bg-[#D91E2A] text-white flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#D91E2A]">
                  {tag}
                </span>
                <h3 className="font-heading text-lg font-bold uppercase leading-snug">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
