"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  ClipboardCheck,
  ListChecks,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Wrench,
} from "lucide-react";
import type { AutoService } from "@/data/types";
import { AUTO_SERVICES } from "@/data/services";
import { useFixTurbo } from "@/context/FixTurboContext";
import { ServiceCard } from "@/components/cards/ServiceCard";

interface ServiceDetailsClientProps {
  service: AutoService;
}

type ServiceTab = "included" | "workflow" | "reviews";

export function ServiceDetailsClient({ service }: ServiceDetailsClientProps) {
  const { openBookingModal } = useFixTurbo();
  const [activeTab, setActiveTab] = useState<ServiceTab>("included");

  const otherServices = AUTO_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-[#0B192C]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <Link href="/services" className="hover:text-[#0B192C]">
              Auto Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-[#0B192C] font-semibold truncate">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Top 2-Column Showcase (matches Car & Part Details) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clean Service Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-[4px] overflow-hidden bg-[#F4F6F9] border border-[#E2E8F0]">
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {service.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-[4px] bg-[#D91E2A] text-white text-xs font-bold uppercase tracking-wider shadow-xs">
                  {service.badge}
                </span>
              )}
            </div>
          </div>

          {/* Right: Summary, Pricing, Highlights, Quick Specs, & Send Inquiry Button */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[#0B192C] text-white text-xs font-bold uppercase tracking-wider">
                  {service.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-xs font-bold text-[#0B192C]">
                  <Clock className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                  {service.duration}
                </span>
                {service.savingsLabel && (
                  <span className="px-2.5 py-0.5 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase">
                    {service.savingsLabel}
                  </span>
                )}
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C] leading-tight">
                {service.name}
              </h1>

              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.round(service.rating) ? "fill-current" : "text-slate-200"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#0B192C] tabular-nums">
                  {service.rating.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500">({service.reviewCount} verified reviews)</span>
              </div>
            </div>

            {/* Clean Price Line */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 py-4 border-y border-[#E2E8F0] tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="font-heading text-4xl font-extrabold text-[#D91E2A] leading-none">
                  ৳{service.basePrice.toLocaleString()}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Starting Sedan Price
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-[4px]">
                Bay Available Today
              </span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{service.shortDescription}</p>

            {/* 4-Column Quick Meta Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { label: "Turnaround Time", value: service.duration, Icon: Timer },
                { label: "Technician Grade", value: "ASE Master Tech", Icon: Wrench },
                { label: "Recommended", value: service.recommendedInterval, Icon: Sparkles },
                { label: "Service Warranty", value: service.warranty, Icon: ShieldCheck },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="p-3.5 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9]">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                    <span className="uppercase font-bold text-[10px] tracking-wider">{label}</span>
                  </div>
                  <p className="font-bold text-sm text-[#0B192C]">{value}</p>
                </div>
              ))}
            </div>

            {/* Action Buttons (Opens Inquiry Modal like Cars) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => openBookingModal({ mode: "appointment", service })}
                className="h-12 px-5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Send Service Inquiry</span>
              </button>
              <Link
                href="/services"
                className="h-12 px-5 rounded-[4px] border-2 border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center transition-colors"
              >
                All Service Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Below the Fold: Clean Tabbed Panel */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[4px] border border-[#E2E8F0] overflow-hidden shadow-xs">
            <div
              role="tablist"
              aria-label="Service package details"
              className="flex flex-wrap bg-[#0B192C] text-white"
            >
              {[
                { id: "included" as const, label: "What's Included & Add-Ons", Icon: ListChecks },
                { id: "workflow" as const, label: "Service Workflow & Warranty", Icon: ClipboardCheck },
                { id: "reviews" as const, label: `Customer Reviews (${service.reviews.length})`, Icon: Star },
              ].map(({ id, label, Icon }) => {
                const selected = activeTab === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(id)}
                    className={`px-6 py-4 flex items-center gap-2 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#D91E2A] text-white"
                        : "text-slate-300 hover:text-white hover:bg-[#142640]"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === "included" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                      Package Deliverables
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.includedItems.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="text-sm font-medium text-[#0B192C]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <h2 className="font-heading text-xl font-extrabold uppercase text-[#0B192C]">
                      Available Optional Add-Ons
                    </h2>
                    <div className="space-y-3">
                      {service.addons.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-start justify-between gap-3 p-4 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]"
                        >
                          <div>
                            <p className="font-bold text-sm text-[#0B192C]">{addon.name}</p>
                            <p className="text-xs text-slate-600 mt-0.5">{addon.description}</p>
                          </div>
                          <span className="font-heading font-extrabold text-base text-[#D91E2A] shrink-0 tabular-nums">
                            +৳{addon.price.toLocaleString()}
                          </span>
                        </div>
                      ))}
                      <div className="p-4 rounded-[4px] bg-[#0B192C] text-white flex items-center justify-between text-xs">
                        <span>SUV (+৳600) &amp; Truck (+৳1,000) bay prep available</span>
                        <button
                          type="button"
                          onClick={() => openBookingModal({ mode: "appointment", service })}
                          className="font-bold uppercase text-[#D91E2A] hover:underline cursor-pointer shrink-0 ml-2"
                        >
                          Inquire Now →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "workflow" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {service.workflowSteps.map((step, i) => (
                      <div
                        key={step.title}
                        className="p-5 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] border-t-4 border-t-[#D91E2A]"
                      >
                        <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#0B192C] text-white font-heading font-bold text-xs mb-2.5">
                          STEP 0{i + 1}
                        </span>
                        <h3 className="font-heading text-base font-bold uppercase text-[#0B192C]">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E2E8F0]">
                    {service.benefits.map((b) => (
                      <div
                        key={b}
                        className="flex items-start gap-2 p-3 rounded-[4px] bg-emerald-50/70 border border-emerald-200 text-xs font-medium text-emerald-950"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.reviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="p-5 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-[4px] bg-[#0B192C] text-white font-bold text-xs flex items-center justify-center">
                            {rev.avatar}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-[#0B192C]">{rev.author}</p>
                            <p className="text-xs text-slate-500">{rev.vehicle}</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Other Service Packages */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D91E2A]">
              Explore More Bays
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-[#0B192C]">
              Other Service Packages
            </h2>
          </div>
          <Link href="/services" className="text-sm font-bold text-[#0B192C] hover:text-[#D91E2A]">
            View All Services →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {otherServices.map((rel) => (
            <ServiceCard key={rel.id} service={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
