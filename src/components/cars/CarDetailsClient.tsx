"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Fuel,
  Gauge,
  MessageSquare,
  Settings2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { Car } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";
import { CarCard } from "@/components/cards/CarCard";
import { useAfterInteractionValidation } from "@/components/ui/useFieldValidation";

interface CarDetailsClientProps {
  car: Car;
  relatedCars: Car[];
}

type DetailTab = "specs" | "inspection" | "inquiry";

export function CarDetailsClient({ car, relatedCars }: CarDetailsClientProps) {
  const { openBookingModal, showToast } = useFixTurbo();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DetailTab>("specs");

  const inquiryFormRef = useRef<HTMLFormElement>(null);
  const [inquirySentRef, setInquirySentRef] = useState<string | null>(null);
  useAfterInteractionValidation(inquiryFormRef, activeTab === "inquiry" && !inquirySentRef);

  const prevImage = () =>
    setActiveImageIdx((i) => (i === 0 ? car.images.length - 1 : i - 1));
  const nextImage = () =>
    setActiveImageIdx((i) => (i === car.images.length - 1 ? 0 : i + 1));

  const handleInlineInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryFormRef.current?.checkValidity()) {
      inquiryFormRef.current?.reportValidity();
      return;
    }
    const code = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    setInquirySentRef(code);
    showToast(`Inquiry ${code} submitted for ${car.year} ${car.name}!`);
  };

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
            <Link href="/cars" className="hover:text-[#0B192C]">
              Buy Cars
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-[#0B192C] font-semibold truncate">
              {car.year} {car.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Top 2-Column Showcase */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Interactive Photo Slider + Thumbnails */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-16/10 rounded-[4px] overflow-hidden bg-[#F4F6F9] border border-[#E2E8F0]">
              <Image
                src={car.images[activeImageIdx]}
                alt={`${car.year} ${car.name} view ${activeImageIdx + 1}`}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <span
                className={`absolute top-4 left-4 px-3 py-1 rounded-[4px] text-xs font-bold uppercase tracking-wider shadow-sm ${
                  car.condition === "New" ? "bg-[#D91E2A] text-white" : "bg-[#0B192C] text-white"
                }`}
              >
                {car.condition}
              </span>

              {car.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#0B192C]/80 hover:bg-[#D91E2A] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#0B192C]/80 hover:bg-[#D91E2A] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {car.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {car.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Select photo ${idx + 1}`}
                    className={`relative aspect-16/10 rounded-[4px] overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? "border-[#D91E2A] shadow-sm"
                        : "border-[#E2E8F0] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Title, Highlights, Quick Specs, Inquiry CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-[4px] text-xs font-bold uppercase tracking-wider ${
                    car.condition === "New" ? "bg-[#D91E2A] text-white" : "bg-[#0B192C] text-white"
                  }`}
                >
                  {car.condition}
                </span>
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-xs font-bold text-[#0B192C]">
                  Mileage: {car.mileage.toLocaleString()} mi
                </span>
                <span className="text-xs text-slate-500 font-mono">VIN: {car.vin}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-[#0B192C] leading-tight">
                {car.year} {car.name}
              </h1>

              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{car.description}</p>
            </div>

            {/* Key Feature Checklist */}
            <div className="rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] p-4 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Key Highlights
              </h2>
              {car.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-[#0B192C]">
                  <CheckCircle2 className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              {[
                { label: "Mileage", value: `${car.mileage.toLocaleString()} mi`, Icon: Gauge },
                { label: "Transmission", value: car.transmission, Icon: Settings2 },
                { label: "Fuel Type", value: car.fuelType, Icon: Fuel },
                { label: "Engine", value: car.engine, Icon: Zap },
                { label: "Drivetrain", value: car.drivetrain, Icon: ShieldCheck },
                { label: "Output", value: car.horsepower, Icon: Zap },
              ].map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="p-3 rounded-[4px] border border-[#E2E8F0] bg-white"
                >
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                    <span className="uppercase font-bold text-[10px]">{label}</span>
                  </div>
                  <p className="font-bold text-[#0B192C] truncate">{value}</p>
                </div>
              ))}
            </div>

            {/* Prominent Action CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => openBookingModal({ mode: "test-drive", car })}
                className="py-3.5 px-5 rounded-[4px] border-2 border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-white font-heading font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Book Test Drive</span>
              </button>
              <button
                type="button"
                onClick={() => openBookingModal({ mode: "buy-car", car })}
                className="py-3.5 px-5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-md transition-colors cursor-pointer"
              >
                Send Purchase Inquiry
              </button>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{car.warranty}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Below the Fold: Tabbed Specs / Inspection / Inquiry Form */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[4px] border border-[#E2E8F0] overflow-hidden shadow-xs">
            <div role="tablist" aria-label="Vehicle information tabs" className="flex flex-wrap border-b border-[#E2E8F0] bg-[#0B192C] text-white">
              {[
                { id: "specs" as const, label: "Full Specifications", Icon: FileText },
                { id: "inspection" as const, label: "Multi-Point Inspection Report", Icon: ClipboardCheck },
                { id: "inquiry" as const, label: "Send Vehicle Inquiry", Icon: MessageSquare },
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
              {activeTab === "specs" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries({
                    ...car.specs,
                    "Exterior Color": car.exteriorColor,
                    "Interior Color": car.interiorColor,
                    VIN: car.vin,
                    Warranty: car.warranty,
                  }).map(([key, val]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-4 px-4 py-3 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0]"
                    >
                      <span className="text-xs font-bold uppercase text-slate-500">{key}</span>
                      <span className="text-sm font-semibold text-[#0B192C] text-right">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "inspection" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-[4px] bg-[#0B192C] text-white">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#D91E2A]">
                        180-Point Certification
                      </p>
                      <h2 className="font-heading text-xl font-bold uppercase">
                        {car.condition === "Refurbished"
                          ? "FixTurbo Master Reconditioned & Certified"
                          : "Factory New Pre-Delivery Inspection Passed"}
                      </h2>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-[4px] bg-emerald-500 text-white font-heading font-bold text-sm uppercase">
                      Certified Safe
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {car.inspectionReport.map((item) => (
                      <div
                        key={item.system}
                        className="p-4 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase text-[#D91E2A]">
                            {item.status}
                          </span>
                          <span className="font-heading font-extrabold text-sm text-[#0B192C]">
                            {item.score}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-[#0B192C]">{item.system}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "inquiry" && (
                <div className="max-w-2xl">
                  {inquirySentRef ? (
                    <div className="p-6 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-center space-y-3">
                      <div className="w-12 h-12 rounded-[4px] bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold uppercase text-[#0B192C]">
                        Inquiry Sent ({inquirySentRef})
                      </h3>
                      <p className="text-sm text-slate-600">
                        Our sales specialist has received your inquiry for the {car.year} {car.name} and will contact you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setInquirySentRef(null)}
                        className="px-5 py-2.5 rounded-[4px] bg-[#0B192C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form ref={inquiryFormRef} onSubmit={handleInlineInquiry} noValidate className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="ft-field">
                          <label htmlFor="car-inq-name" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                            Full Name *
                          </label>
                          <input
                            id="car-inq-name"
                            type="text"
                            required
                            placeholder="Tariq Rahman"
                            data-error="car-inq-name-err"
                            className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                          />
                          <div id="car-inq-name-err" className="ft-error-msg">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Please enter your name.</span>
                          </div>
                        </div>
                        <div className="ft-field">
                          <label htmlFor="car-inq-phone" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                            Mobile Number *
                          </label>
                          <input
                            id="car-inq-phone"
                            type="tel"
                            required
                            placeholder="01711-000000"
                            data-error="car-inq-phone-err"
                            className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                          />
                          <div id="car-inq-phone-err" className="ft-error-msg">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Please enter your mobile number.</span>
                          </div>
                        </div>
                      </div>
                      <div className="ft-field">
                        <label htmlFor="car-inq-email" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                          Email Address *
                        </label>
                        <input
                          id="car-inq-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          data-error="car-inq-email-err"
                          className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                        />
                        <div id="car-inq-email-err" className="ft-error-msg">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter a valid email address.</span>
                        </div>
                      </div>
                      <div className="ft-field">
                        <label htmlFor="car-inq-msg" className="block text-xs font-bold uppercase text-slate-600 mb-1">
                          Inquiry Message *
                        </label>
                        <textarea
                          id="car-inq-msg"
                          rows={3}
                          required
                          placeholder={`I'm interested in the ${car.year} ${car.name}. Please share availability and showroom visit details.`}
                          data-error="car-inq-msg-err"
                          className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#0B192C]"
                        />
                        <div id="car-inq-msg-err" className="ft-error-msg">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Please write a short inquiry message.</span>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
                      >
                        Send Vehicle Inquiry
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Vehicles */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D91E2A]">
              Similar Inventory
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-[#0B192C]">
              Related Vehicles
            </h2>
          </div>
          <Link href="/cars" className="text-sm font-bold text-[#0B192C] hover:text-[#D91E2A]">
            View All Cars →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedCars.slice(0, 3).map((rel) => (
            <CarCard key={rel.id} car={rel} showBuyNow={false} />
          ))}
        </div>
      </section>
    </div>
  );
}
