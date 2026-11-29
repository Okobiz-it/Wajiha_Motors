"use client";

import { FormEvent, useState } from "react";
import type { AdminService, HeroSlide } from "@/types/admin";
import { ModalWrapper } from "./ModalWrapper";

export function ServiceFormModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: AdminService | null;
  onSave: (srv: AdminService) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [category, setCategory] = useState(initial?.category || "Value Combos");
  const [badge, setBadge] = useState(initial?.badge || "Best Value");
  const [basePrice, setBasePrice] = useState(initial?.basePrice ?? 2500);
  const [duration, setDuration] = useState(initial?.duration || "60 Mins");
  const [warranty, setWarranty] = useState(initial?.warranty || "12-Mo Guarantee");
  const [image, setImage] = useState(
    initial?.image ||
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80"
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `srv-${Date.now()}`,
      name,
      category,
      badge,
      basePrice: Number(basePrice),
      duration,
      warranty,
      image,
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Service Package" : "Add Service Package"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Service Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ultimate Wash & Service Combo"
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {["Car Wash", "Detailing & Wax", "Mechanical Service", "Value Combos"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Badge Label</label>
            <input
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Base Price (৳) *</label>
            <input
              type="number"
              required
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Duration *</label>
            <input
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Warranty</label>
            <input
              value={warranty}
              onChange={(e) => setWarranty(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Image URL *</label>
          <input
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] text-xs"
          />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold uppercase text-xs tracking-wider cursor-pointer"
          >
            Save Service
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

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
  const [badge, setBadge] = useState(initial?.badge || "Featured");
  const [title, setTitle] = useState(initial?.title || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [ctaLabel, setCtaLabel] = useState(initial?.ctaLabel || "Explore Now");
  const [ctaHref, setCtaHref] = useState(initial?.ctaHref || "/cars");
  const [image, setImage] = useState(
    initial?.image ||
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `slide-${Date.now()}`,
      badge,
      title,
      subtitle,
      ctaLabel,
      ctaHref,
      image,
      active: initial?.active ?? true,
      order: initial?.order ?? nextOrder,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Hero Slide" : "Add Hero Slide"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Badge *</label>
            <input
              required
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Target Route</label>
            <select
              value={ctaHref}
              onChange={(e) => setCtaHref(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="/cars">/cars</option>
              <option value="/parts">/parts</option>
              <option value="/services">/services</option>
              <option value="/about">/about</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Headline *</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subtitle *</label>
          <input
            required
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">CTA Button Label</label>
          <input
            required
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Banner Image URL *</label>
          <input
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] text-xs"
          />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold uppercase text-xs tracking-wider cursor-pointer"
          >
            Save Slide
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
