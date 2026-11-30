"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";
import type { AdminBrand, AdminCategory, AdminPart } from "@/types/admin";
import { ModalWrapper } from "./ModalWrapper";
import { MultiImageUploader } from "../ui/ImageUploader";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

interface ProductFormModalProps {
  mode: "parts" | "accessories";
  initial?: AdminPart | null;
  categories: AdminCategory[];
  brands: AdminBrand[];
  featuredCount: number;
  onSave: (item: AdminPart) => void;
  onClose: () => void;
}

/**
 * Shared modal for creating/updating Car Parts and Car Accessories.
 */
export function ProductFormModal({
  mode,
  initial,
  categories,
  brands,
  featuredCount,
  onSave,
  onClose,
}: ProductFormModalProps) {
  const isAccessory = mode === "accessories";
  const categoryOptions = categories.filter(
    (c) => c.active && (isAccessory ? c.vertical === "Accessories" : c.vertical === "Parts")
  );
  const brandOptions = brands.filter(
    (b) =>
      b.active &&
      (isAccessory
        ? b.type === "Accessories" || b.type === "Parts" || b.type === "All"
        : b.type === "Parts" || b.type === "Vehicles & Parts" || b.type === "All")
  );

  const [name, setName] = useState(initial?.name || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [sku, setSku] = useState(
    () =>
      initial?.sku ||
      `${isAccessory ? "WM-ACC" : "WM-PRT"}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [brand, setBrand] = useState(initial?.brand || brandOptions[0]?.name || "Brembo");
  const [category, setCategory] = useState(
    initial?.category || categoryOptions[0]?.name || (isAccessory ? "Interiors" : "Brakes & Rotors")
  );
  const [mrp, setMrp] = useState(initial?.mrp ?? 250);
  const [price, setPrice] = useState(initial?.price ?? 199);
  const [stockCount, setStockCount] = useState(initial?.stockCount ?? 20);
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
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

  const canToggleFeatured = featured || featuredCount < 6;
  const computedDiscount = mrp > price && mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setErrorMsg("Please upload at least one product image.");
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
      id: initial?.id || `${isAccessory ? "acc" : "part"}-${Date.now()}`,
      slug: slug || `${mode}-${Date.now()}`,
      name: name.trim(),
      subtitle: subtitle.trim(),
      sku: sku.trim(),
      brand,
      category,
      price: Number(price),
      mrp: Number(mrp),
      discountPercent: computedDiscount,
      stockCount: Number(stockCount),
      inStock,
      featured,
      images,
      thumbnail: thumbUrl,
      image: thumbUrl,
      specs: pairsToSpecsRecord(specRows),
      richContent,
      compatibleMakes: initial?.compatibleMakes || ["Toyota", "Honda", "Nissan"],
      compatibleModels: initial?.compatibleModels || ["All Models"],
      compatibleEngines: initial?.compatibleEngines || ["All Engines"],
    });
  };

  return (
    <ModalWrapper
      title={
        initial
          ? `Edit ${isAccessory ? "Accessory" : "Auto Part"}: ${initial.name}`
          : `Add New ${isAccessory ? "Car Accessory" : "Car Part"}`
      }
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 text-sm">
        <MultiImageUploader
          folder={mode}
          images={images}
          thumbnail={thumbnail}
          onChange={(imgs, thumb) => {
            setImages(imgs);
            setThumbnail(thumb);
            setErrorMsg("");
          }}
        />
        {errorMsg && <p className="text-xs font-bold text-[#D91E2A]">{errorMsg}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Product Title *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                isAccessory ? "e.g. 70mai 4K Dual-Channel Dashcam" : "e.g. Brembo Drilled Rotor Pair"
              }
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">SKU *</label>
            <input
              required
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] font-mono"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Sub-title (Shown under product title on Details page) *
            </label>
            <input
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short descriptive sub-title shown right under the product heading..."
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              ক্যাটাগরি (Category) *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {categoryOptions.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              ব্র্যান্ড (Brand) *
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {brandOptions.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] w-full cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="w-4 h-4 accent-[#0054A6]"
              />
              <span className="text-xs font-bold text-[#062A53]">In Stock</span>
            </label>
          </div>
        </div>

        {/* Left & Right Spec Table Builder */}
        <SpecTableBuilder
          title="বিস্তারিত স্পেসিফিকেশন (Left & Right Table)"
          addLabel="Add Specification"
          rows={specRows}
          onChange={setSpecRows}
        />

        {/* Rich Text Editor for Features & Fitment */}
        <RichTextEditor
          label="Features & Fitment Info (Appears Under বৈশিষ্ট্য ও ফিটমেন্ট তথ্য)"
          helperText="Displayed directly under the specification tables on the Client page"
          value={richContent}
          onChange={setRichContent}
        />

        {/* Pricing Section */}
        <div className="p-4 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0054A6]">
              Pricing &amp; Inventory
            </span>
            {computedDiscount > 0 && (
              <span className="px-2 py-0.5 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold">
                -{computedDiscount}% Discount
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Initial Price / MRP (৳) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={mrp}
                onChange={(e) => setMrp(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Discounted Sale Price (৳) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white tabular-nums font-bold text-[#D91E2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Stock Count</label>
              <input
                type="number"
                value={stockCount}
                onChange={(e) => setStockCount(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Featured Toggle (Max 6) */}
        <div className="p-4 rounded-[4px] bg-blue-50/70 border border-blue-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Star className={`w-5 h-5 ${featured ? "text-amber-500 fill-current" : "text-slate-400"}`} />
            <div>
              <p className="font-bold text-[#062A53] text-xs sm:text-sm">
                Show on Homepage ({isAccessory ? "জনপ্রিয় কার অ্যাক্সেসরিজ" : "জনপ্রিয় কার পার্টস"})
              </p>
              <p className="text-[11px] text-slate-600">
                Maximum 6 items can be featured on the homepage ({featuredCount}/6 currently selected).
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
              {canToggleFeatured ? "Featured" : "Limit (6/6)"}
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
            {initial ? `Save ${isAccessory ? "Accessory" : "Part"}` : `Create ${isAccessory ? "Accessory" : "Part"}`}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
