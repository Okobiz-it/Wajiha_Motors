"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Save, Star } from "lucide-react";
import type { AdminDatabase, AdminService } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { MultiImageUploader } from "../ui/ImageUploader";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

const VEHICLE_CATEGORIES = ["Sedan", "SUV", "Truck"] as const;

export function ServiceFormView({ serviceId }: { serviceId?: string }) {
  const router = useRouter();
  const { db, persistDb, notify } = useAdminDb();
  if (!db) return null;

  const initial = serviceId ? db.services.find((s) => s.id === serviceId) || null : null;
  if (serviceId && !initial) {
    return (
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-10 text-center space-y-3">
        <p className="text-sm font-bold text-[#062A53]">Auto service not found.</p>
        <Link href="/services" className="text-xs font-bold text-[#0054A6] hover:underline">
          ← Back to Auto Services
        </Link>
      </div>
    );
  }

  return (
    <ServiceFormInner
      key={initial?.id || "new"}
      db={db}
      initial={initial}
      notify={notify}
      onSave={async (srv) => {
        const exists = db.services.some((x) => x.id === srv.id);
        const nextServices = exists
          ? db.services.map((x) => (x.id === srv.id ? srv : x))
          : [srv, ...db.services];
        await persistDb(
          { ...db, services: nextServices },
          exists ? `Updated "${srv.name}".` : `Created "${srv.name}".`
        );
        router.push("/services");
      }}
    />
  );
}

function ServiceFormInner({
  db,
  initial,
  onSave,
  notify,
}: {
  db: AdminDatabase;
  initial: AdminService | null;
  onSave: (srv: AdminService) => Promise<void>;
  notify: (m: string) => void;
}) {

  const featuredCount = db.services.filter((s) => s.featured).length;
  const otherFeaturedCount = initial?.featured ? featuredCount - 1 : featuredCount;
  const maxFeaturedReached = otherFeaturedCount >= 3;

  const [name, setName] = useState(initial?.name || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [category, setCategory] = useState(initial?.category || "Car Wash");
  const [badge, setBadge] = useState(initial?.badge || "Certified Care");
  const [duration, setDuration] = useState(initial?.duration || "45 Mins");
  const [warranty, setWarranty] = useState(initial?.warranty || "Service Warranty");
  const [recommendedInterval, setRecommendedInterval] = useState(
    initial?.recommendedInterval || "Every 5,000 KM"
  );
  const [supportedVehicles, setSupportedVehicles] = useState<string[]>(
    initial?.supportedVehicles?.length ? initial.supportedVehicles : ["Sedan", "SUV", "Truck"]
  );
  const [images, setImages] = useState<string[]>(
    initial?.images?.length ? initial.images : initial?.image ? [initial.image] : []
  );
  const [thumbnail, setThumbnail] = useState(
    initial?.thumbnail || initial?.image || initial?.images?.[0] || ""
  );
  const [specPairs, setSpecPairs] = useState<SpecPair[]>(() => specsRecordToPairs(initial?.specs));
  const [richContent, setRichContent] = useState(initial?.richContent || "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);

  const toggleVehicle = (v: string) => {
    setSupportedVehicles((prev) =>
      prev.includes(v) ? (prev.length > 1 ? prev.filter((x) => x !== v) : prev) : [...prev, v]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (featured && maxFeaturedReached) {
      notify("Maximum 3 featured services allowed on Homepage.");
      return;
    }
    setSaving(true);
    const id = initial?.id || `srv-${Date.now()}`;
    const slug =
      initial?.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const resolvedThumb = thumbnail && images.includes(thumbnail) ? thumbnail : images[0] || "";

    await onSave({
      id,
      slug: slug || id,
      name: name.trim(),
      subtitle: subtitle.trim(),
      category,
      badge: badge.trim() || "Certified Care",
      duration,
      warranty,
      recommendedInterval,
      supportedVehicles,
      images,
      thumbnail: resolvedThumb,
      specs: pairsToSpecsRecord(specPairs),
      richContent,
      featured,
      active: initial?.active ?? true,
    });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-6xl">
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Auto Services</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {initial ? `Edit Service: ${initial.name}` : "Add New Auto Service"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/services"
            className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-slate-600 hover:bg-[#F5F7FA] inline-flex items-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-60 text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : initial ? "Save Changes" : "Publish Service"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4 text-xs">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Service Package Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Service Title *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Synthetic Oil & Inspection Combo"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Sub-title</label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Short package summary displayed under heading on details page..."
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  <option value="Car Wash">Car Wash</option>
                  <option value="Detailing & Wax">Detailing &amp; Wax</option>
                  <option value="Mechanical Service">Mechanical Service</option>
                  <option value="Value Combos">Value Combos</option>
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Badge Label</label>
                <input
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="Popular Combo"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Duration *</label>
                <input
                  required
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="45 Mins"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Warranty</label>
                <input
                  value={warranty}
                  onChange={(e) => setWarranty(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  Recommended Service Interval
                </label>
                <input
                  value={recommendedInterval}
                  onChange={(e) => setRecommendedInterval(e.target.value)}
                  placeholder="Every 5,000 KM or 6 Months"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-2">
                  Applicable Vehicle Categories (Used by Homepage Filter)
                </label>
                <div className="flex flex-wrap gap-3">
                  {VEHICLE_CATEGORIES.map((vc) => (
                    <label
                      key={vc}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] cursor-pointer font-bold text-[#062A53]"
                    >
                      <input
                        type="checkbox"
                        checked={supportedVehicles.includes(vc)}
                        onChange={() => toggleVehicle(vc)}
                        className="w-4 h-4 accent-[#0054A6]"
                      />
                      <span>{vc}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <SpecTableBuilder
              title="সার্ভিসের বিবরণ ও স্পেসিফিকেশন"
              addButtonLabel="Add Services"
              pairs={specPairs}
              onChange={setSpecPairs}
            />
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <RichTextEditor
              label="সার্ভিসের আওতাভুক্ত সুবিধাসমূহ"
              helperText="Displays cleanly under সার্ভিসের আওতাভুক্ত সুবিধাসমূহ on Client service details page"
              value={richContent}
              onChange={setRichContent}
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-3">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53]">
              Homepage Placement
            </h3>
            <label
              className={`flex items-start gap-2.5 p-3.5 rounded-[4px] border cursor-pointer ${
                featured
                  ? "bg-amber-50 border-amber-300 text-[#062A53]"
                  : "bg-[#F5F7FA] border-[#DCE3EC] text-slate-600"
              }`}
            >
              <input
                type="checkbox"
                checked={featured}
                disabled={!featured && maxFeaturedReached}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#0054A6] mt-0.5"
              />
              <div className="text-xs space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  Featured on Homepage
                </p>
                <p className="text-[11px] text-slate-500">
                  Shows in &ldquo;কার কেয়ার ও সার্ভিস কম্বো&rdquo; ({otherFeaturedCount}/3 slots used).
                </p>
              </div>
            </label>
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <MultiImageUploader
              label="Service Gallery & Card Thumbnail"
              folder="services"
              images={images}
              thumbnail={thumbnail}
              onChange={(nextImgs, nextThumb) => {
                setImages(nextImgs);
                setThumbnail(nextThumb);
              }}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
