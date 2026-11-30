"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";
import type { AdminService, HeroSlide } from "@/types/admin";
import { ModalWrapper } from "./ModalWrapper";
import { MultiImageUploader, SingleImageUploader } from "../ui/ImageUploader";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

export function ServiceFormModal({
  initial,
  featuredCount,
  onSave,
  onClose,
}: {
  initial?: AdminService | null;
  featuredCount: number;
  onSave: (srv: AdminService) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [category, setCategory] = useState(initial?.category || "Car Wash");
  const [badge, setBadge] = useState(initial?.badge || "Certified Care");
  const [basePrice, setBasePrice] = useState(initial?.basePrice ?? 1500);
  const [duration, setDuration] = useState(initial?.duration || "45 Mins");
  const [warranty, setWarranty] = useState(initial?.warranty || "Spot-Free Guarantee");
  const [images, setImages] = useState<string[]>(
    initial?.images?.length ? initial.images : initial?.image ? [initial.image] : []
  );
  const [thumbnail, setThumbnail] = useState(
    initial?.thumbnail || initial?.image || initial?.images?.[0] || ""
  );
  const [specRows, setSpecRows] = useState<SpecPair[]>(() => specsRecordToPairs(initial?.specs));
  const [richContent, setRichContent] = useState(initial?.richContent || "");
  const [featured, setFeatured] = useState(Boolean(initial?.featured));
  const [errorMsg, setErrorMsg] = useState("");

  const canToggleFeatured = featured || featuredCount < 3;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setErrorMsg("Please upload at least one service image.");
      return;
    }
    const slug =
      initial?.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const thumbUrl = thumbnail || images[0];

    onSave({
      id: initial?.id || `srv-${Date.now()}`,
      slug: slug || `srv-${Date.now()}`,
      name: name.trim(),
      subtitle: subtitle.trim(),
      category,
      badge,
      basePrice: Number(basePrice),
      duration,
      warranty,
      recommendedInterval: initial?.recommendedInterval || "Every 6 Months",
      images,
      thumbnail: thumbUrl,
      image: thumbUrl,
      specs: pairsToSpecsRecord(specRows),
      richContent,
      featured,
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper
      title={initial ? `Edit Service: ${initial.name}` : "Add Service Package"}
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 text-sm">
        <MultiImageUploader
          folder="services"
          images={images}
          thumbnail={thumbnail}
          onChange={(imgs, thumb) => {
            setImages(imgs);
            setThumbnail(thumb);
            setErrorMsg("");
          }}
        />
        {errorMsg && <p className="text-xs font-bold text-[#D91E2A]">{errorMsg}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Service Package Name *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ultimate Wash & Service Combo"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Sub-title (Shown under Service Title) *
            </label>
            <input
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short service summary shown below heading..."
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="Car Wash">Car Wash</option>
              <option value="Detailing & Wax">Detailing &amp; Wax</option>
              <option value="Mechanical Service">Mechanical Service</option>
              <option value="Value Combos">Value Combos</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Starting Price (৳) *
            </label>
            <input
              type="number"
              required
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Duration *</label>
            <input
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Badge / Warranty</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Best Value"
                className="w-full h-10 px-2.5 rounded-[4px] border border-[#DCE3EC]"
              />
              <input
                value={warranty}
                onChange={(e) => setWarranty(e.target.value)}
                placeholder="Warranty"
                className="w-full h-10 px-2.5 rounded-[4px] border border-[#DCE3EC]"
              />
            </div>
          </div>
        </div>

        {/* Left & Right Service Details Table Builder */}
        <SpecTableBuilder
          title="সার্ভিসের বিবরণ ও স্পেসিফিকেশন (Left & Right Table)"
          addLabel="Add Services"
          rows={specRows}
          onChange={setSpecRows}
        />

        {/* Rich Text Editor for Included Facilities */}
        <RichTextEditor
          label="Included Facilities (Appears Under সার্ভিসের আওতাভুক্ত সুবিধাসমূহ)"
          helperText="Displayed directly under the service specification tables"
          value={richContent}
          onChange={setRichContent}
        />

        {/* Featured Toggle (Max 3) */}
        <div className="p-4 rounded-[4px] bg-blue-50/70 border border-blue-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Star className={`w-5 h-5 ${featured ? "text-amber-500 fill-current" : "text-slate-400"}`} />
            <div>
              <p className="font-bold text-[#062A53] text-xs sm:text-sm">
                Show on Homepage (কার কেয়ার ও সার্ভিস কম্বো)
              </p>
              <p className="text-[11px] text-slate-600">
                Maximum 3 services can be featured on the homepage ({featuredCount}/3 currently selected).
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              disabled={!canToggleFeatured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#0054A6]"
            />
            <span className="text-xs font-bold text-[#062A53]">
              {canToggleFeatured ? "Featured" : "Limit (3/3)"}
            </span>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] text-xs font-bold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase cursor-pointer"
          >
            Save Service
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

/**
 * Image-only Hero Slide modal displaying exact recommended banner ratio (16:5 / ~1920x600px).
 */
export function SlideFormModal({
  initial,
  nextOrder,
  onSave,
  onClose,
}: {
  initial?: HeroSlide | null;
  nextOrder: number;
  onSave: (slide: HeroSlide) => void;
  onClose: () => void;
}) {
  const [image, setImage] = useState(initial?.image || "");
  const [order, setOrder] = useState(initial?.order || nextOrder);
  const [active, setActive] = useState(initial?.active ?? true);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!image) {
      setErrorMsg("Please upload a hero banner image.");
      return;
    }
    onSave({
      id: initial?.id || `slide-${Date.now()}`,
      image,
      order: Number(order),
      active,
      title: initial?.title || `Banner #${order}`,
    });
  };

  return (
    <ModalWrapper
      title={initial ? "Edit Homepage Banner" : "Upload Homepage Banner"}
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 text-sm">
        <SingleImageUploader
          label="Homepage Hero Banner Image *"
          ratioHint="Exact Ratio: 16:5 • Recommended Size: 1920 × 600 px (Wide)"
          folder="hero"
          maxWidth={1920}
          value={image}
          onChange={(url) => {
            setImage(url);
            setErrorMsg("");
          }}
        />
        {errorMsg && <p className="text-xs font-bold text-[#D91E2A]">{errorMsg}</p>}

        <div className="grid grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Display Order
            </label>
            <input
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <label className="flex items-center gap-2 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="w-4 h-4 accent-[#0054A6]"
            />
            <span className="text-xs font-bold text-[#062A53]">Active on Homepage</span>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] text-xs font-bold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase cursor-pointer"
          >
            Save Banner
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
