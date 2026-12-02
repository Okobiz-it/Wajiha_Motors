"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, Car, Cog, MessageSquare, Package, Wrench } from "lucide-react";
import { useAdminDb } from "@/context/AdminDbContext";

export function OverviewView() {
  const { db } = useAdminDb();
  if (!db) return null;

  return (
    <div className="space-y-6">
      <div className="rounded-[4px] bg-gradient-to-r from-[#0054A6] via-[#053A7A] to-[#062A53] text-white p-6 sm:p-8 shadow-sm">
        <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-white/15 text-[11px] font-bold uppercase tracking-widest mb-2">
          Control Dashboard
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase">
          Welcome to WAJIAH MOTORS Admin
        </h2>
        <p className="text-sm text-blue-100 mt-1 max-w-2xl">
          Manage homepage hero banners, partner brands, vehicle body types, cars, genuine parts,
          accessories, auto services, customer reviews, engineers, bookings, and verified orders.
        </p>
        <div className="flex flex-wrap gap-2.5 mt-5">
          <Link
            href="/cars/new"
            className="px-4 py-2 rounded-[4px] bg-white text-[#0054A6] hover:bg-blue-50 font-heading font-bold text-xs uppercase tracking-wider"
          >
            + Add Vehicle
          </Link>
          <Link
            href="/parts/new"
            className="px-4 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider"
          >
            + Add Auto Part
          </Link>
          <Link
            href="/hero-slides"
            className="px-4 py-2 rounded-[4px] bg-white/15 hover:bg-white/25 text-white font-heading font-bold text-xs uppercase tracking-wider"
          >
            Hero Slides &amp; Brands
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Vehicles", value: db.cars.length, Icon: Car, color: "bg-blue-50 text-[#0054A6]", href: "/cars" },
          { label: "Car Parts", value: db.parts.length, Icon: Cog, color: "bg-indigo-50 text-indigo-600", href: "/parts" },
          { label: "Accessories", value: db.accessories.length, Icon: Package, color: "bg-cyan-50 text-cyan-700", href: "/accessories" },
          { label: "Services", value: db.services.length, Icon: Wrench, color: "bg-emerald-50 text-emerald-600", href: "/services" },
          { label: "Brands", value: db.brands.length, Icon: Award, color: "bg-purple-50 text-purple-600", href: "/hero-slides" },
          { label: "Inquiries", value: db.inquiries.length, Icon: MessageSquare, color: "bg-red-50 text-[#D91E2A]", href: "/inquiries" },
        ].map(({ label, value, Icon, color, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] p-4 space-y-3 shadow-2xs transition-colors"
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
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-extrabold uppercase text-[#062A53]">
              Recent Bookings &amp; Messages (Latest 5)
            </h3>
            <Link
              href="/inquiries"
              className="text-xs font-bold text-[#0054A6] hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {db.inquiries.slice(0, 5).map((inq) => (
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
                <Link
                  href="/inquiries"
                  className="px-3 py-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-bold text-[#062A53] hover:border-[#0054A6] shrink-0"
                >
                  Details
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-extrabold uppercase text-[#062A53]">
              Active Hero Banners
            </h3>
            <Link
              href="/hero-slides"
              className="text-xs font-bold text-[#0054A6] hover:underline"
            >
              Manage Slides →
            </Link>
          </div>
          <div className="space-y-3">
            {db.heroSlides.map((slide) => (
              <div
                key={slide.id}
                className="p-3 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-24 h-9 rounded-[4px] overflow-hidden shrink-0 border border-[#DCE3EC] bg-white">
                    <Image src={slide.image} alt={`Slide ${slide.order}`} fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-[#062A53] truncate">
                      Homepage Banner #{slide.order}
                    </p>
                    <p className="text-[11px] text-slate-500">16:5 Wide Banner</p>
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
    </div>
  );
}
