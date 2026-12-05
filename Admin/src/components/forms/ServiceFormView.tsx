"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Plus, Save, Star } from "lucide-react";
import type { AdminDatabase, AdminService } from "@/types/admin";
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
        const ok = await persistDb(
          { ...db, services: nextServices },
          exists ? `Updated "${srv.name}".` : `Created "${srv.name}".`
        );
        if (ok) router.push("/services");
        return ok;
      }}
    />
  );
}

function buildServiceSnapshot(v: {
  name: string;
  slug: string;
  subtitle: string;
  category: string;
  duration: string;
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

function ServiceFormInner({
  db,
  initial,
  onSave,
  notify,
}: {
  db: AdminDatabase;
  initial: AdminService | null;
  onSave: (srv: AdminService) => Promise<boolean>;
  notify: (m: string) => void;
}) {
  const categoryOptions = db.categories.filter((c) => c.active && c.vertical === "Services");
  const featuredCount = db.services.filter((s) => s.featured).length;
  const otherFeaturedCount = initial?.featured ? featuredCount - 1 : featuredCount;
  const maxFeaturedReached = otherFeaturedCount >= 3;

  const initCategory = initial?.category || categoryOptions[0]?.name || "Car Wash";
  const initImages = initial?.images?.length ? initial.images : initial?.image ? [initial.image] : [];
  const initThumb = initial?.thumbnail || initial?.image || initImages[0] || "";
  const initSpecPairs = specsRecordToPairs(initial?.specs);

  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(false);
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [category, setCategory] = useState(initCategory);
  const [duration, setDuration] = useState(initial?.duration || "45 Mins");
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

  const normalizedSlug = slugify(slug);
  const slugCollision = hasSlugCollision(db.services, normalizedSlug, initial?.id);
  const slugError = !normalizedSlug
    ? "URL slug is required."
    : slugCollision
      ? `Slug "${normalizedSlug}" is already used by another service.`
      : null;

  const [initialSnapshot] = useState(() => {
    if (!initial) return "";
    return buildServiceSnapshot({
      name: (initial.name || "").trim(),
      slug: slugify(initial.slug || ""),
      subtitle: (initial.subtitle || "").trim(),
      category: initCategory,
      duration: (initial.duration || "45 Mins").trim(),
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

  const currentSnapshot = buildServiceSnapshot({
    name: name.trim(),
    slug: normalizedSlug,
    subtitle: subtitle.trim(),
    category,
    duration: duration.trim(),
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
      notify("Maximum 3 featured services allowed on Homepage.");
      return;
    }
    setSaving(true);
    const id = initial?.id || `srv-${Date.now()}`;
    const resolvedThumb = resolveGalleryThumbnail(thumbnail, images, youtubeVideos);

    await onSave({
      id,
      slug: normalizedSlug,
      name: name.trim(),
      subtitle: subtitle.trim(),
      category,
      duration: duration.trim(),
      images,
      youtubeVideos,
      galleryOrder,
      thumbnail: resolvedThumb,
      specs: pairsToSpecsRecord(specPairs),
      richContent,
      featured,
      active: initial?.active ?? true,
    });
    setSaving(false);
  };

  const submitDisabled = saving || Boolean(slugError) || (Boolean(initial) && !isDirty);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full">
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link href="/services" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Auto Services</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {initial ? `Edit Service: ${initial.name}` : "Add New Auto Service"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {initial && !isDirty && (
            <span className="text-[11px] font-semibold text-slate-400">No edits yet</span>
          )}
          <Link href="/services" className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-slate-600 hover:bg-[#F5F7FA] inline-flex items-center">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitDisabled}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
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
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Full Synthetic Oil & Inspection Combo"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>

              <SlugField
                prefix="/services/"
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
                  placeholder="Short package summary displayed under heading on details page..."
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Category *</label>
                <div className="flex items-center gap-1.5">
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="flex-1 min-w-0 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    {categoryOptions.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <Link
                    href="/services/categories"
                    title="Manage Service Categories"
                    aria-label="Manage Service Categories"
                    className="w-10 h-10 shrink-0 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:bg-[#0054A6] hover:text-white hover:border-[#0054A6] text-[#0054A6] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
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
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <MultiImageUploader
              label="Service Gallery & Card Thumbnail"
              folder="services"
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
          <SpecTableBuilder title="সার্ভিসের বিবরণ ও স্পেসিফিকেশন" addButtonLabel="Add Services" pairs={specPairs} onChange={setSpecPairs} />
        </div>
        <div className="xl:col-span-6 bg-white rounded-[4px] border border-[#DCE3EC] p-6">
          <RichTextEditor label="সার্ভিসের আওতাভুক্ত সুবিধাসমূহ" helperText="Displays cleanly under সার্ভিসের আওতাভুক্ত সুবিধাসমূহ on Client service details page" value={richContent} onChange={setRichContent} />
        </div>
      </div>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#062A53]">Homepage Placement</span>
        <label className={`inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-[4px] border cursor-pointer text-xs ${featured ? "bg-amber-50 border-amber-300 text-[#062A53]" : "bg-[#F5F7FA] border-[#DCE3EC] text-slate-600"}`}>
          <input type="checkbox" checked={featured} disabled={!featured && maxFeaturedReached} onChange={(e) => setFeatured(e.target.checked)} className="w-4 h-4 accent-[#0054A6]" />
          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="font-bold">Featured on Homepage</span>
          <span className="text-[11px] text-slate-500">(Shows in &ldquo;কার কেয়ার ও সার্ভিস কম্বো&rdquo; • {otherFeaturedCount}/3 slots used)</span>
        </label>
      </div>
    </form>
  );
}
