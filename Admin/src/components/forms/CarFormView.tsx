"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Plus, Save, Star } from "lucide-react";
import type { AdminCar, AdminDatabase } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { hasSlugCollision, slugify } from "@/lib/slug";
import { resolveGalleryThumbnail } from "@/lib/youtube";
import { MultiImageUploader, PdfBrochureUploader } from "../ui/ImageUploader";
import { SlugField } from "../ui/SlugField";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

export function CarFormView({ carId }: { carId?: string }) {
  const router = useRouter();
  const { db, persistDb, notify } = useAdminDb();
  if (!db) return null;

  const initial = carId ? db.cars.find((c) => c.id === carId) || null : null;
  if (carId && !initial) {
    return (
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-10 text-center space-y-3">
        <p className="text-sm font-bold text-[#062A53]">Vehicle not found.</p>
        <Link href="/cars" className="text-xs font-bold text-[#0054A6] hover:underline">
          ← Back to Vehicles
        </Link>
      </div>
    );
  }

  return (
    <CarFormInner
      key={initial?.id || "new"}
      db={db}
      initial={initial}
      onSave={async (car) => {
        const exists = db.cars.some((c) => c.id === car.id);
        const nextCars = exists
          ? db.cars.map((c) => (c.id === car.id ? car : c))
          : [car, ...db.cars];
        const ok = await persistDb(
          { ...db, cars: nextCars },
          exists ? `Updated "${car.name}".` : `Created "${car.name}".`
        );
        if (ok) router.push("/cars");
        return ok;
      }}
      notify={notify}
    />
  );
}

function buildCarSnapshot(v: {
  name: string;
  slug: string;
  usageType: string;
  make: string;
  vehicleType: string;
  condition: string;
  mileage: number;
  transmission: string;
  fuelType: string;
  seatCount: string;
  payload: string;
  bodyLength: string;
  torque: string;
  tireSize: string;
  images: string[];
  youtubeVideos: string[];
  galleryOrder: string[];
  brochureUrl: string;
  thumbnail: string;
  specs: { label: string; value: string }[];
  richContent: string;
  featured: boolean;
}) {
  return JSON.stringify(v);
}

function CarFormInner({
  db,
  initial,
  onSave,
  notify,
}: {
  db: AdminDatabase;
  initial: AdminCar | null;
  onSave: (car: AdminCar) => Promise<boolean>;
  notify: (m: string) => void;
}) {
  const brandOptions = db.brands.filter(
    (b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All")
  );
  const activeBodyTypes = db.bodyTypes.filter((b) => b.active);
  const carCategoryOptions = db.categories.filter((c) => c.active && c.vertical === "Cars");
  const fuelTypeOptions = Array.from(
    new Set(
      [
        "Hybrid",
        "Gasoline",
        "Diesel",
        "Electric",
        "Octane",
        "Petrol",
        "CNG",
        ...db.cars.map((c) => (c.fuelType || "").trim()),
      ].filter(Boolean)
    )
  );
  const featuredCount = db.cars.filter((c) => c.featured).length;

  const initUsage = initial?.usageType || carCategoryOptions[0]?.name || "Passenger";
  const initMake = initial?.make || brandOptions[0]?.name || "Toyota";
  const initBody = initial?.vehicleType || activeBodyTypes[0]?.name || "SUV";
  const initImages = initial?.images?.length ? initial.images : initial?.image ? [initial.image] : [];
  const initThumb = initial?.thumbnail || initial?.image || initImages[0] || "";
  const initSpecPairs = specsRecordToPairs(initial?.specs);

  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(false);
  const year = initial?.year || 0;
  const model = initial?.model || "";
  const [usageType, setUsageType] = useState(initUsage);
  const [make, setMake] = useState(initMake);
  const [vehicleType, setVehicleType] = useState(initBody);
  const [condition, setCondition] = useState<"New" | "Refurbished">(initial?.condition || "New");
  const [mileage, setMileage] = useState(initial?.mileage ?? 0);
  const [transmission, setTransmission] = useState<"Automatic" | "Manual">(initial?.transmission || "Automatic");
  const [fuelType, setFuelType] = useState(initial?.fuelType || fuelTypeOptions[0] || "Hybrid");
  const [seatCount, setSeatCount] = useState(initial?.seatCount || "");
  const [payload, setPayload] = useState(initial?.payload || "");
  const [bodyLength, setBodyLength] = useState(initial?.bodyLength || "");
  const [torque, setTorque] = useState(initial?.torque || "");
  const [tireSize, setTireSize] = useState(initial?.tireSize || "");
  const isCommercial = usageType.toLowerCase().includes("commercial");
  const engine = initial?.engine || "";
  const horsepower = initial?.horsepower || "";
  const drivetrain = initial?.drivetrain || "";
  const description = initial?.description || "";
  const [images, setImages] = useState<string[]>(initImages);
  const [youtubeVideos, setYoutubeVideos] = useState<string[]>(initial?.youtubeVideos || []);
  const [galleryOrder, setGalleryOrder] = useState<string[]>(
    initial?.galleryOrder?.length
      ? initial.galleryOrder
      : [...initImages, ...(initial?.youtubeVideos || [])]
  );
  const [brochureUrl, setBrochureUrl] = useState(initial?.brochureUrl || "");
  const [thumbnail, setThumbnail] = useState(initThumb);
  const [specPairs, setSpecPairs] = useState<SpecPair[]>(initSpecPairs);
  const [richContent, setRichContent] = useState(initial?.richContent || "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);

  const otherFeaturedCount = initial?.featured ? featuredCount - 1 : featuredCount;
  const maxFeaturedReached = otherFeaturedCount >= 6;

  const normalizedSlug = slugify(slug);
  const slugCollision = hasSlugCollision(db.cars, normalizedSlug, initial?.id);
  const slugError = !normalizedSlug
    ? "URL slug is required."
    : slugCollision
      ? `Slug "${normalizedSlug}" is already used by another vehicle.`
      : null;

  const [initialSnapshot] = useState(() => {
    if (!initial) return "";
    return buildCarSnapshot({
      name: (initial.name || "").trim(),
      slug: slugify(initial.slug || ""),
      usageType: initUsage,
      make: initMake,
      vehicleType: initBody,
      condition: initial.condition || "New",
      mileage: Number(initial.mileage ?? 0),
      transmission: initial.transmission || "Automatic",
      fuelType: (initial.fuelType || "Hybrid").trim(),
      seatCount: (initial.seatCount || "").trim(),
      payload: (initial.payload || "").trim(),
      bodyLength: (initial.bodyLength || "").trim(),
      torque: (initial.torque || "").trim(),
      tireSize: (initial.tireSize || "").trim(),
      images: initImages,
      youtubeVideos: initial.youtubeVideos || [],
      galleryOrder: initial.galleryOrder?.length
        ? initial.galleryOrder
        : [...initImages, ...(initial.youtubeVideos || [])],
      brochureUrl: initial.brochureUrl || "",
      thumbnail: initThumb,
      specs: initSpecPairs.map(({ label, value }) => ({ label, value })),
      richContent: initial.richContent || "",
      featured: initial.featured ?? false,
    });
  });

  const currentSnapshot = buildCarSnapshot({
    name: name.trim(),
    slug: normalizedSlug,
    usageType,
    make,
    vehicleType,
    condition,
    mileage: Number(mileage),
    transmission,
    fuelType: fuelType.trim(),
    seatCount: seatCount.trim(),
    payload: payload.trim(),
    bodyLength: bodyLength.trim(),
    torque: torque.trim(),
    tireSize: tireSize.trim(),
    images,
    youtubeVideos,
    galleryOrder,
    brochureUrl,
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
      notify("Maximum 6 featured cars allowed on Homepage.");
      return;
    }
    setSaving(true);
    const id = initial?.id || `car-${Date.now()}`;
    const resolvedThumb = resolveGalleryThumbnail(thumbnail, images, youtubeVideos);

    await onSave({
      id,
      slug: normalizedSlug,
      name: name.trim(),
      year: Number(year),
      make,
      model: model.trim(),
      usageType,
      condition,
      vehicleType,
      mileage: Number(mileage),
      transmission,
      fuelType: fuelType.trim(),
      seatCount: seatCount.trim(),
      payload: payload.trim(),
      bodyLength: bodyLength.trim(),
      torque: torque.trim(),
      tireSize: tireSize.trim(),
      engine: engine.trim(),
      drivetrain: drivetrain.trim(),
      horsepower: horsepower.trim(),
      exteriorColor: initial?.exteriorColor || "",
      interiorColor: initial?.interiorColor || "",
      vin: initial?.vin || "",
      warranty: initial?.warranty || "",
      featured,
      images,
      youtubeVideos,
      galleryOrder,
      brochureUrl: brochureUrl.trim(),
      thumbnail: resolvedThumb,
      specs: pairsToSpecsRecord(specPairs),
      richContent,
      description: description.trim(),
      active: initial?.active ?? true,
    });
    setSaving(false);
  };

  const submitDisabled = saving || Boolean(slugError) || (Boolean(initial) && !isDirty);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full">
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link href="/cars" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Vehicles</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {initial ? `Edit Vehicle: ${initial.name}` : "Add New Vehicle"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {initial && !isDirty && (
            <span className="text-[11px] font-semibold text-slate-400">No edits yet</span>
          )}
          <Link href="/cars" className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-slate-600 hover:bg-[#F5F7FA] inline-flex items-center">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitDisabled}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : initial ? "Save Changes" : "Publish Vehicle"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Basic Details &amp; Classification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Vehicle Name *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Toyota RAV4 Hybrid XLE"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>

              <SlugField
                prefix="/cars/"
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

              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Category (গাড়ির ধরন) *</label>
                <select
                  value={usageType}
                  onChange={(e) => setUsageType(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  {carCategoryOptions.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Brand *</label>
                <div className="flex items-center gap-1.5">
                  <select value={make} onChange={(e) => setMake(e.target.value)} className="flex-1 min-w-0 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    {brandOptions.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  <Link
                    href="/cars/categories"
                    title="Manage Car Brands"
                    aria-label="Manage Car Brands"
                    className="w-10 h-10 shrink-0 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:bg-[#0054A6] hover:text-white hover:border-[#0054A6] text-[#0054A6] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Body Type *</label>
                <div className="flex items-center gap-1.5">
                  <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} className="flex-1 min-w-0 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    {activeBodyTypes.map((bt) => (
                      <option key={bt.id} value={bt.name}>{bt.name}</option>
                    ))}
                  </select>
                  <Link
                    href="/cars/body-types"
                    title="Manage Body Types"
                    aria-label="Manage Body Types"
                    className="w-10 h-10 shrink-0 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:bg-[#0054A6] hover:text-white hover:border-[#0054A6] text-[#0054A6] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">গাড়ির অবস্থা *</label>
                <select value={condition} onChange={(e) => setCondition(e.target.value as "New" | "Refurbished")} className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                  <option value="New">নতুন (New)</option>
                  <option value="Refurbished">রিকন্ডিশনড (Refurbished)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Car Card Highlights &amp; Drivetrain
            </h3>
            {isCommercial ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">1. Payload *</label>
                  <input
                    type="text"
                    required
                    value={payload}
                    onChange={(e) => setPayload(e.target.value)}
                    placeholder="e.g. 1.5 Ton"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">2. Body Length *</label>
                  <input
                    type="text"
                    required
                    value={bodyLength}
                    onChange={(e) => setBodyLength(e.target.value)}
                    placeholder="e.g. 9.5 ft"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">3. Torque *</label>
                  <input
                    type="text"
                    required
                    value={torque}
                    onChange={(e) => setTorque(e.target.value)}
                    placeholder="e.g. 250 Nm"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">4. Tire Size *</label>
                  <input
                    type="text"
                    required
                    value={tireSize}
                    onChange={(e) => setTireSize(e.target.value)}
                    placeholder="e.g. 7.00 R16"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">1. Mileage (মাইলেজ) *</label>
                  <input type="number" required value={mileage} onChange={(e) => setMileage(Number(e.target.value) || 0)} className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm" />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">2. Transmission *</label>
                  <select value={transmission} onChange={(e) => setTransmission(e.target.value as "Automatic" | "Manual")} className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm">
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">3. Fuel Type *</label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                  >
                    {fuelTypeOptions.map((ft) => (
                      <option key={ft} value={ft}>
                        {ft}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">4. Seat Count (আসন) *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={seatCount}
                    onChange={(e) => setSeatCount(e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <MultiImageUploader
              label="Vehicle Gallery & Card Thumbnail"
              folder="cars"
              images={images}
              thumbnail={thumbnail}
              onChange={(nextImgs, nextThumb) => { setImages(nextImgs); setThumbnail(nextThumb); }}
              youtubeVideos={youtubeVideos}
              onYoutubeVideosChange={setYoutubeVideos}
              galleryOrder={galleryOrder}
              onGalleryOrderChange={setGalleryOrder}
            />
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <PdfBrochureUploader
              label="Vehicle Brochure (PDF)"
              folder="brochures"
              value={brochureUrl}
              onChange={setBrochureUrl}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-6 bg-white rounded-[4px] border border-[#DCE3EC] p-6">
          <SpecTableBuilder title="বিস্তারিত স্পেসিফিকেশন" addButtonLabel="Add Specification" pairs={specPairs} onChange={setSpecPairs} />
        </div>
        <div className="xl:col-span-6 bg-white rounded-[4px] border border-[#DCE3EC] p-6">
          <RichTextEditor label="বিস্তারিত স্পেসিফিকেশন এর নিচের তথ্য / শর্তাবলি" helperText="Displays cleanly below বিস্তারিত স্পেসিফিকেশন on Client vehicle details page" value={richContent} onChange={setRichContent} />
        </div>
      </div>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#062A53]">Homepage Placement</span>
        <label className={`inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-[4px] border cursor-pointer text-xs ${featured ? "bg-amber-50 border-amber-300 text-[#062A53]" : "bg-[#F5F7FA] border-[#DCE3EC] text-slate-600"}`}>
          <input type="checkbox" checked={featured} disabled={!featured && maxFeaturedReached} onChange={(e) => setFeatured(e.target.checked)} className="w-4 h-4 accent-[#0054A6]" />
          <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="font-bold">Featured on Homepage</span>
          <span className="text-[11px] text-slate-500">(Shows in &ldquo;এক নজরে আমাদের গাড়িগুলো&rdquo; • {otherFeaturedCount}/6 slots used)</span>
        </label>
      </div>
    </form>
  );
}
