"use client";

import Image from "next/image";
import {
  Award,
  Car,
  Cog,
  FolderTree,
  MessageSquare,
  Pencil,
  Plus,
  Trash2,
  Wrench,
} from "lucide-react";
import type { AdminDatabase, HeroSlide } from "@/types/admin";

interface OverviewSectionProps {
  db: AdminDatabase;
  onNavigate: (tab: "categories" | "inquiries" | "slides") => void;
  onOpenCarModal: () => void;
  onOpenPartModal: () => void;
}

export function OverviewSection({
  db,
  onNavigate,
  onOpenCarModal,
  onOpenPartModal,
}: OverviewSectionProps) {
  return (
    <>
      <div className="rounded-[4px] bg-gradient-to-r from-[#0054A6] via-[#053A7A] to-[#062A53] text-white p-6 sm:p-8 shadow-sm">
        <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-white/15 text-[11px] font-bold uppercase tracking-widest mb-2">
          Control Dashboard
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase">
          Welcome to WAJIAH MOTORS Admin
        </h2>
        <p className="text-sm text-blue-100 mt-1 max-w-2xl">
          Manage homepage hero slides, categories &amp; subcategories, automotive brands,
          vehicles, genuine OEM parts, service combos, customer inquiries, and bKash/Nagad orders.
        </p>
        <div className="flex flex-wrap gap-2.5 mt-5">
          <button
            type="button"
            onClick={onOpenCarModal}
            className="px-4 py-2 rounded-[4px] bg-white text-[#0054A6] hover:bg-blue-50 font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            + Add Vehicle
          </button>
          <button
            type="button"
            onClick={onOpenPartModal}
            className="px-4 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            + Add Auto Part
          </button>
          <button
            type="button"
            onClick={() => onNavigate("categories")}
            className="px-4 py-2 rounded-[4px] bg-white/15 hover:bg-white/25 text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Manage Categories
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Vehicles", value: db.cars.length, Icon: Car, color: "bg-blue-50 text-[#0054A6]" },
          { label: "Car Parts", value: db.parts.length, Icon: Cog, color: "bg-indigo-50 text-indigo-600" },
          { label: "Services", value: db.services.length, Icon: Wrench, color: "bg-emerald-50 text-emerald-600" },
          { label: "Categories", value: db.categories.length, Icon: FolderTree, color: "bg-amber-50 text-amber-600" },
          { label: "Brands", value: db.brands.length, Icon: Award, color: "bg-purple-50 text-purple-600" },
          { label: "Inquiries", value: db.inquiries.length, Icon: MessageSquare, color: "bg-red-50 text-[#D91E2A]" },
        ].map(({ label, value, Icon, color }) => (
          <div
            key={label}
            className="bg-white rounded-[4px] border border-[#DCE3EC] p-4 space-y-3 shadow-2xs"
          >
            <div className={`w-9 h-9 rounded-[4px] flex items-center justify-center ${color}`}>
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-2xl font-extrabold text-[#062A53] tabular-nums">
                {value}
              </p>
              <p className="text-xs font-medium text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-extrabold uppercase text-[#062A53]">
              Recent Customer Inquiries
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("inquiries")}
              className="text-xs font-bold text-[#0054A6] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {db.inquiries.slice(0, 4).map((inq) => (
              <div
                key={inq.id}
                className="p-3.5 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#062A53]">{inq.customerName}</span>
                    <span className="px-2 py-0.5 rounded-[4px] bg-blue-100 text-[#0054A6] text-[10px] font-bold uppercase">
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {inq.type} • {inq.subject}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("inquiries")}
                  className="px-3 py-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53] hover:border-[#0054A6] cursor-pointer shrink-0"
                >
                  Details
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-extrabold uppercase text-[#062A53]">
              Active Hero Slides
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("slides")}
              className="text-xs font-bold text-[#0054A6] hover:underline cursor-pointer"
            >
              Manage Slides →
            </button>
          </div>
          <div className="space-y-3">
            {db.heroSlides.map((slide) => (
              <div
                key={slide.id}
                className="p-3 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-14 h-10 rounded-[4px] overflow-hidden shrink-0 border border-[#DCE3EC]">
                    <Image src={slide.image} alt={slide.title} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-[#062A53] truncate">
                      {slide.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Order #{slide.order} • CTA: {slide.ctaLabel}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase shrink-0 ${
                    slide.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {slide.active ? "Active" : "Paused"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

interface SlidesSectionProps {
  db: AdminDatabase;
  persistDb: (next: AdminDatabase, message: string) => void;
  onEditSlide: (slide: HeroSlide | null) => void;
}

export function SlidesSection({ db, persistDb, onEditSlide }: SlidesSectionProps) {
  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Homepage Sliding Banners
          </h2>
          <p className="text-xs text-slate-500">
            Manage static image banners sliding across the WAJIAH MOTORS Client homepage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onEditSlide(null)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Hero Slide
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {db.heroSlides.map((slide) => (
          <div
            key={slide.id}
            className="rounded-[4px] border border-[#DCE3EC] overflow-hidden bg-[#F5F7FA] flex flex-col justify-between"
          >
            <div>
              <div className="relative h-40 bg-[#062A53]">
                <Image src={slide.image} alt={slide.title} fill sizes="360px" className="object-cover" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-[#D91E2A] text-white text-[10px] font-bold uppercase">
                  {slide.badge}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <p className="font-heading text-lg font-bold text-[#062A53] leading-snug">
                  {slide.title}
                </p>
                <p className="text-xs text-slate-600 line-clamp-2">{slide.subtitle}</p>
                <p className="text-[11px] font-mono text-slate-500 pt-1">
                  Link: {slide.ctaHref} ({slide.ctaLabel})
                </p>
              </div>
            </div>
            <div className="px-4 py-3 bg-white border-t border-[#DCE3EC] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  persistDb(
                    {
                      ...db,
                      heroSlides: db.heroSlides.map((s) =>
                        s.id === slide.id ? { ...s, active: !s.active } : s
                      ),
                    },
                    "Slide status updated."
                  )
                }
                className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold uppercase cursor-pointer ${
                  slide.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                }`}
              >
                {slide.active ? "Active" : "Inactive"}
              </button>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onEditSlide(slide)}
                  aria-label="Edit slide"
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    persistDb(
                      {
                        ...db,
                        heroSlides: db.heroSlides.filter((s) => s.id !== slide.id),
                      },
                      "Slide deleted."
                    )
                  }
                  aria-label="Delete slide"
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
