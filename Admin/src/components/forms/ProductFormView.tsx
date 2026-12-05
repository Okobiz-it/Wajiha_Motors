"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Plus, Save, Star, Tag } from "lucide-react";
import type { AdminDatabase, AdminPart, DiscountType } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { hasSlugCollision, slugify } from "@/lib/slug";
import { resolveGalleryThumbnail } from "@/lib/youtube";
import { MultiImageUploader } from "../ui/ImageUploader";
import { SlugField } from "../ui/SlugField";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

function computePricing(mrp: number, discountType: DiscountType, discountValue: number) {
  const safeMrp = Math.max(0, Number(mrp) || 0);
  const safeVal = Math.max(0, Number(discountValue) || 0);
  let price = safeMrp;
  if (discountType === "percent") {
    const pct = Math.min(99, safeVal);
    price = Math.round(safeMrp * (1 - pct / 100) * 100) / 100;
  } else if (discountType === "fixed") {
    price = Math.max(0, Math.round((safeMrp - safeVal) * 100) / 100);
  }
  const discountPercent =
    safeMrp > price && safeMrp > 0 ? Math.round(((safeMrp - price) / safeMrp) * 100) : 0;
  return { price, discountPercent };
}

export function ProductFormView({
  mode,
  itemId,
}: {
  mode: "parts" | "accessories";
  itemId?: string;
}) {
  const router = useRouter();
  const { db, persistDb, notify } = useAdminDb();
  if (!db) return null;

  const isAccessory = mode === "accessories";
  const list = isAccessory ? db.accessories : db.parts;
  const backHref = isAccessory ? "/accessories" : "/parts";
  const initial = itemId ? list.find((p) => p.id === itemId) || null : null;

  if (itemId && !initial) {
    return (
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-10 text-center space-y-3">
        <p className="text-sm font-bold text-[#062A53]">
          {isAccessory ? "Accessory" : "Car Part"} not found.
        </p>
        <Link href={backHref} className="text-xs font-bold text-[#0054A6] hover:underline">
          ← Back to List
        </Link>
      </div>
    );
  }

  return (
    <ProductFormInner
      key={initial?.id || "new"}
      db={db}
      mode={mode}
      initial={initial}
      backHref={backHref}
      notify={notify}
      onSave={async (item) => {
        const exists = list.some((x) => x.id === item.id);
        const nextList = exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list];
        const ok = await persistDb(
          isAccessory ? { ...db, accessories: nextList } : { ...db, parts: nextList },
          exists ? `Updated "${item.name}".` : `Created "${item.name}".`
        );
        if (ok) router.push(backHref);
        return ok;
      }}
    />
  );
}

function buildProductSnapshot(v: {
  name: string;
  slug: string;
  subtitle: string;
  sku: string;
  brand: string;
  category: string;
  mrp: number;
  discountType: DiscountType;
  discountValue: number;
  stockCount: number;
  inStock: boolean;
  images: string[];
  youtubeVideos: string[];
  galleryOrder: string[];
  thumbnail: string;
  specs: { label: string; value: string }[];
  richContent: string;
  featured: boolean;
}) {
  return JSON.stringify(v);
}

function ProductFormInner({
  db,
  mode,
  initial,
  backHref,
  onSave,
  notify,
}: {
  db: AdminDatabase;
  mode: "parts" | "accessories";
  initial: AdminPart | null;
  backHref: string;
  onSave: (item: AdminPart) => Promise<boolean>;
  notify: (m: string) => void;
}) {
  const isAccessory = mode === "accessories";
  const list = isAccessory ? db.accessories : db.parts;
  const featuredCount = list.filter((p) => p.featured).length;
  const otherFeaturedCount = initial?.featured ? featuredCount - 1 : featuredCount;
  const maxFeaturedReached = otherFeaturedCount >= 6;

  const categoryOptions = db.categories.filter(
    (c) => c.active && (isAccessory ? c.vertical === "Accessories" : c.vertical === "Parts")
  );
  const brandOptions = db.brands.filter(
    (b) =>
      b.active &&
      (isAccessory
        ? b.type === "Accessories" || b.type === "All"
        : b.type === "Parts" || b.type === "Vehicles & Parts" || b.type === "All")
  );

  const initBrand = initial?.brand || brandOptions[0]?.name || "";
  const initCat = initial?.category || categoryOptions[0]?.name || "";
  const initDiscountType: DiscountType =
    initial?.discountType || (initial && initial.discountPercent > 0 ? "percent" : "none");
  const initDiscountValue = initial?.discountValue ?? (initial?.discountPercent || 0);
  const initImages = initial?.images?.length ? initial.images : initial?.image ? [initial.image] : [];
  const initThumb = initial?.thumbnail || initial?.image || initImages[0] || "";
  const initSpecPairs = specsRecordToPairs(initial?.specs);

  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(false);
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [sku, setSku] = useState(
    () =>
      initial?.sku ||
      `${isAccessory ? "WM-ACC" : "WM-PRT"}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [brand, setBrand] = useState(initBrand);
  const [category, setCategory] = useState(initCat);
  const [mrp, setMrp] = useState(initial?.mrp ?? 500);
  const [discountType, setDiscountType] = useState<DiscountType>(initDiscountType);
  const [discountValue, setDiscountValue] = useState<number>(initDiscountValue);
  const stockCount = initial?.stockCount ?? 20;
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
  const [images, setImages] = useState<string[]>(initImages);
  const [youtubeVideos, setYoutubeVideos] = useState<string[]>(initial?.youtubeVideos || []);
  const [galleryOrder, setGalleryOrder] = useState<string[]>(
    initial?.galleryOrder?.length
      ? initial.galleryOrder
      : [...initImages, ...(initial?.youtubeVideos || [])]
  );
  const [thumbnail, setThumbnail] = useState(initThumb);
  const [specPairs, setSpecPairs] = useState<SpecPair[]>(initSpecPairs);
  const [richContent, setRichContent] = useState(initial?.richContent || "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);

  const { price: sellingPrice, discountPercent } = computePricing(mrp, discountType, discountValue);

  const normalizedSlug = slugify(slug);
  const slugCollision = hasSlugCollision(list, normalizedSlug, initial?.id);
  const slugError = !normalizedSlug
    ? "URL slug is required."
    : slugCollision
      ? `Slug "${normalizedSlug}" is already used by another item.`
      : null;

  const [initialSnapshot] = useState(() => {
    if (!initial) return "";
    return buildProductSnapshot({
      name: (initial.name || "").trim(),
      slug: slugify(initial.slug || ""),
      subtitle: (initial.subtitle || "").trim(),
      sku: (initial.sku || "").trim(),
      brand: initBrand,
      category: initCat,
      mrp: Number(initial.mrp ?? 500),
      discountType: initDiscountType,
      discountValue: initDiscountType === "none" ? 0 : Number(initDiscountValue),
      stockCount: Number(initial.stockCount ?? 20),
      inStock: initial.inStock ?? true,
      images: initImages,
      youtubeVideos: initial.youtubeVideos || [],
      galleryOrder: initial.galleryOrder?.length
        ? initial.galleryOrder
        : [...initImages, ...(initial.youtubeVideos || [])],
      thumbnail: initThumb,
      specs: initSpecPairs.map(({ label, value }) => ({ label, value })),
      richContent: initial.richContent || "",
      featured: initial.featured ?? false,
    });
  });

  const currentSnapshot = buildProductSnapshot({
    name: name.trim(),
    slug: normalizedSlug,
    subtitle: subtitle.trim(),
    sku: sku.trim(),
    brand,
    category,
    mrp: Number(mrp),
    discountType,
    discountValue: discountType === "none" ? 0 : Number(discountValue),
    stockCount: Number(stockCount),
    inStock,
    images,
    youtubeVideos,
    galleryOrder,
    thumbnail,
    specs: specPairs.map(({ label, value }) => ({ label, value })),
    richContent,
    featured,
  });
  const isDirty = !initial || currentSnapshot !== initialSnapshot;

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) setSlug(slugify(val));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (slugError) {
      notify(slugError);
      return;
    }
    if (featured && maxFeaturedReached) {
      notify(`Maximum 6 featured ${isAccessory ? "accessories" : "car parts"} allowed on Homepage.`);
      return;
    }
    setSaving(true);
    const id = initial?.id || `${isAccessory ? "acc" : "part"}-${Date.now()}`;
    const resolvedThumb = resolveGalleryThumbnail(thumbnail, images, youtubeVideos);

    await onSave({
      id,
      slug: normalizedSlug,
      name: name.trim(),
      subtitle: subtitle.trim(),
      sku: sku.trim(),
      brand,
      category,
      mrp: Number(mrp),
      price: sellingPrice,
      discountType,
      discountValue: discountType === "none" ? 0 : Number(discountValue),
      discountPercent,
      stockCount: Number(stockCount),
      inStock,
      featured,
      images,
      youtubeVideos,
      galleryOrder,
      thumbnail: resolvedThumb,
      specs: pairsToSpecsRecord(specPairs),
      richContent,
      compatibleMakes: initial?.compatibleMakes || [],
      compatibleModels: initial?.compatibleModels || [],
      compatibleEngines: initial?.compatibleEngines || [],
    });
    setSaving(false);
  };

  const submitDisabled = saving || Boolean(slugError) || (Boolean(initial) && !isDirty);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full">
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link href={backHref} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {isAccessory ? "Car Accessories" : "Car Parts"}</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {initial ? `Edit ${isAccessory ? "Accessory" : "Car Part"}` : `Add New ${isAccessory ? "Car Accessory" : "Car Part"}`}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {initial && !isDirty && (
            <span className="text-[11px] font-semibold text-slate-400">No edits yet</span>
          )}
          <Link href={backHref} className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-slate-600 hover:bg-[#F5F7FA] inline-flex items-center">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitDisabled}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : initial ? "Save Changes" : "Publish Product"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4 text-xs">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Product Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Title *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder={isAccessory ? "70mai A810 4K Dual Dashcam" : "Brembo Xtra Brake Rotor Pair"}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>

              <SlugField
                prefix={isAccessory ? "/accessories/" : "/parts/"}
                value={slug}
                error={slugError}
                onChange={(v) => {
                  setSlugTouched(true);
                  setSlug(v);
                }}
                onRegenerate={() => {
                  setSlugTouched(false);
                  setSlug(slugify(name));
                }}
              />

              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Sub-title</label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Short product tagline shown below the heading on details page..."
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">ক্যাটাগরি *</label>
                <div className="flex items-center gap-1.5">
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="flex-1 min-w-0 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    {categoryOptions.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <Link
                    href={isAccessory ? "/accessories/categories" : "/parts/categories"}
                    title="Manage Categories"
                    aria-label="Manage Categories"
                    className="w-10 h-10 shrink-0 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:bg-[#0054A6] hover:text-white hover:border-[#0054A6] text-[#0054A6] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">ব্র্যান্ড *</label>
                <div className="flex items-center gap-1.5">
                  <select value={brand} onChange={(e) => setBrand(e.target.value)} className="flex-1 min-w-0 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    {brandOptions.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  <Link
                    href={isAccessory ? "/accessories/brands" : "/parts/brands"}
                    title="Manage Brands"
                    aria-label="Manage Brands"
                    className="w-10 h-10 shrink-0 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:bg-[#0054A6] hover:text-white hover:border-[#0054A6] text-[#0054A6] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">SKU Code</label>
                <input value={sku} onChange={(e) => setSku(e.target.value)} className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] font-mono text-sm" />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] w-full cursor-pointer font-bold text-[#062A53]">
                  <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="w-4 h-4 accent-[#0054A6]" />
                  In Stock
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4 text-xs">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#D91E2A]" />
              Pricing &amp; Discount (Percentage % or Fixed Taka ৳)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Regular Price (MRP ৳) *</label>
                <input type="number" step="0.01" required value={mrp} onChange={(e) => setMrp(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm font-bold" />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Discount Type</label>
                <select
                  value={discountType}
                  onChange={(e) => {
                    const next = e.target.value as DiscountType;
                    setDiscountType(next);
                    if (next === "none") setDiscountValue(0);
                  }}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  <option value="none">No Discount</option>
                  <option value="percent">Percentage (%)</option>
                  <option value="fixed">Fixed Amount (৳)</option>
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  {discountType === "percent" ? "Discount (%)" : discountType === "fixed" ? "Discount (৳ Off)" : "Discount Value"}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  max={discountType === "percent" ? 99 : mrp}
                  disabled={discountType === "none"}
                  value={discountType === "none" ? 0 : discountValue}
                  onChange={(e) => setDiscountValue(Number(e.target.value) || 0)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm disabled:bg-slate-100"
                />
              </div>
            </div>

            <div className="rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase text-slate-500">Final Selling Price:</span>
                <span className="font-heading text-2xl font-extrabold text-[#D91E2A] tabular-nums">
                  ৳{sellingPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                {discountPercent > 0 && (
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold">
                    -{discountPercent}% ছাড়
                  </span>
                )}
              </div>
              {discountType !== "none" && mrp > sellingPrice && (
                <span className="text-xs text-slate-500 line-through tabular-nums">Original: ৳{mrp.toLocaleString()}</span>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <MultiImageUploader
              label={`${isAccessory ? "Accessory" : "Car Part"} Gallery & Thumbnail`}
              folder={mode}
              images={images}
              thumbnail={thumbnail}
              onChange={(nextImgs, nextThumb) => { setImages(nextImgs); setThumbnail(nextThumb); }}
              youtubeVideos={youtubeVideos}
              onYoutubeVideosChange={setYoutubeVideos}
              galleryOrder={galleryOrder}
              onGalleryOrderChange={setGalleryOrder}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-6 bg-white rounded-[4px] border border-[#DCE3EC] p-6">
          <SpecTableBuilder title="বিস্তারিত স্পেসিফিকেশন" addButtonLabel="Add Specification" pairs={specPairs} onChange={setSpecPairs} />
        </div>
        <div className="xl:col-span-6 bg-white rounded-[4px] border border-[#DCE3EC] p-6">
          <RichTextEditor label="বৈশিষ্ট্য ও ফিটমেন্ট তথ্য" helperText="Displays under বৈশিষ্ট্য ও ফিটমেন্ট তথ্য on Client details page" value={richContent} onChange={setRichContent} />
        </div>
      </div>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#062A53]">Homepage Placement</span>
        <label className={`inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-[4px] border cursor-pointer text-xs ${featured ? "bg-amber-50 border-amber-300 text-[#062A53]" : "bg-[#F5F7FA] border-[#DCE3EC] text-slate-600"}`}>
          <input type="checkbox" checked={featured} disabled={!featured && maxFeaturedReached} onChange={(e) => setFeatured(e.target.checked)} className="w-4 h-4 accent-[#0054A6]" />
          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="font-bold">Featured on Homepage</span>
          <span className="text-[11px] text-slate-500">
            (Shows in &ldquo;{isAccessory ? "জনপ্রিয় কার অ্যাক্সেসরিজ" : "জনপ্রিয় কার পার্টস"}&rdquo; • {otherFeaturedCount}/6 slots used)
          </span>
        </label>
      </div>
    </form>
  );
}
