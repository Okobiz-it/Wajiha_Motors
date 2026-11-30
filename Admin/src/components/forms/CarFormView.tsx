"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowLeft, Save, Star } from "lucide-react";
import type { AdminCar, AdminDatabase } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { MultiImageUploader } from "../ui/ImageUploader";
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
        await persistDb(
          { ...db, cars: nextCars },
          exists ? `Updated "${car.name}".` : `Created "${car.name}".`
        );
        router.push("/cars");
      }}
      notify={notify}
    />
  );
}

function CarFormInner({
  db,
  initial,
  onSave,
  notify,
}: {
  db: AdminDatabase;
  initial: AdminCar | null;
  onSave: (car: AdminCar) => Promise<void>;
  notify: (m: string) => void;
}) {

  const brandOptions = db.brands.filter(
    (b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All")
  );
  const activeBodyTypes = db.bodyTypes.filter((b) => b.active);
  const featuredCount = db.cars.filter((c) => c.featured).length;

  const [name, setName] = useState(initial?.name || "");
  const [year, setYear] = useState(initial?.year || 2025);
  const [model, setModel] = useState(initial?.model || "");
  const [usageType, setUsageType] = useState<"Passenger" | "Commercial">(
    initial?.usageType || "Passenger"
  );
  const [make, setMake] = useState(initial?.make || brandOptions[0]?.name || "Toyota");
  const [vehicleType, setVehicleType] = useState(
    initial?.vehicleType || activeBodyTypes[0]?.name || "SUV"
  );
  const [condition, setCondition] = useState<"New" | "Refurbished">(
    initial?.condition || "New"
  );
  const [mileage, setMileage] = useState(initial?.mileage ?? 0);
  const [transmission, setTransmission] = useState<"Automatic" | "Manual">(
    initial?.transmission || "Automatic"
  );
  const [fuelType, setFuelType] = useState(initial?.fuelType || "Hybrid");
  const [engine, setEngine] = useState(initial?.engine || "2.0L Turbo");
  const [horsepower, setHorsepower] = useState(initial?.horsepower || "200 HP");
  const [drivetrain, setDrivetrain] = useState(initial?.drivetrain || "AWD");
  const [description, setDescription] = useState(initial?.description || "");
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

  const otherFeaturedCount = initial?.featured ? featuredCount - 1 : featuredCount;
  const maxFeaturedReached = otherFeaturedCount >= 6;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (featured && maxFeaturedReached) {
      notify("Maximum 6 featured cars allowed on Homepage.");
      return;
    }
    setSaving(true);
    const id = initial?.id || `car-${Date.now()}`;
    const slug =
      initial?.slug ||
      `${name}-${year}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const resolvedThumb = thumbnail && images.includes(thumbnail) ? thumbnail : images[0] || "";

    await onSave({
      id,
      slug: slug || id,
      name: name.trim(),
      year: Number(year),
      make,
      model: model.trim() || name.trim(),
      usageType,
      condition,
      vehicleType,
      mileage: Number(mileage),
      transmission,
      fuelType,
      engine,
      drivetrain,
      horsepower,
      exteriorColor: initial?.exteriorColor || "Pearl White",
      interiorColor: initial?.interiorColor || "Black",
      vin: initial?.vin || "VERIFIED",
      warranty: initial?.warranty || "1 Year Official Warranty",
      featured,
      images,
      thumbnail: resolvedThumb,
      specs: pairsToSpecsRecord(specPairs),
      richContent,
      description,
      active: initial?.active ?? true,
    });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-6xl">
      {/* Top Action Header */}
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/cars"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Vehicles</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {initial ? `Edit Vehicle: ${initial.year} ${initial.name}` : "Add New Vehicle"}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/cars"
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
            <span>{saving ? "Saving..." : initial ? "Save Changes" : "Publish Vehicle"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          {/* Card 1: Classification */}
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Basic Details &amp; Classification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Vehicle Name *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Toyota RAV4 Hybrid XLE"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Year *</label>
                  <input
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Model</label>
                  <input
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="RAV4"
                    className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">গাড়ির ধরন *</label>
                <select
                  value={usageType}
                  onChange={(e) => setUsageType(e.target.value as "Passenger" | "Commercial")}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  <option value="Passenger">প্যাসেঞ্জার (Passenger)</option>
                  <option value="Commercial">কমার্শিয়াল (Commercial)</option>
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Brand *</label>
                <select
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  {brandOptions.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                  {!brandOptions.some((b) => b.name === make) && (
                    <option value={make}>{make}</option>
                  )}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Body Type *</label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  {activeBodyTypes.map((bt) => (
                    <option key={bt.id} value={bt.name}>
                      {bt.name}
                    </option>
                  ))}
                  {!activeBodyTypes.some((bt) => bt.name === vehicleType) && (
                    <option value={vehicleType}>{vehicleType}</option>
                  )}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">গাড়ির অবস্থা *</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as "New" | "Refurbished")}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  <option value="New">নতুন (New)</option>
                  <option value="Refurbished">রিকন্ডিশনড (Refurbished)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card 2: 4 Card Summary Items */}
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] border-b border-[#DCE3EC] pb-3">
              Car Card Highlights &amp; Drivetrain
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-600 mb-1">1. Mileage (মাইল) *</label>
                <input
                  type="number"
                  required
                  value={mileage}
                  onChange={(e) => setMileage(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">2. Transmission *</label>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value as "Automatic" | "Manual")}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
                >
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">3. Fuel Type *</label>
                <input
                  required
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  placeholder="Hybrid / Gasoline / Diesel"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Engine</label>
                <input
                  value={engine}
                  onChange={(e) => setEngine(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Horsepower</label>
                <input
                  value={horsepower}
                  onChange={(e) => setHorsepower(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Drivetrain</label>
                <input
                  value={drivetrain}
                  onChange={(e) => setDrivetrain(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Short Summary Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief vehicle summary..."
                className="w-full p-3 rounded-[4px] border border-[#DCE3EC] text-sm"
              />
            </div>
          </div>

          {/* Card 3: Unified Specifications Table */}
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <SpecTableBuilder
              title="বিস্তারিত স্পেসিফিকেশন"
              addButtonLabel="Add Specification"
              pairs={specPairs}
              onChange={setSpecPairs}
            />
          </div>

          {/* Card 4: Rich Text Content */}
          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <RichTextEditor
              label="বিস্তারিত স্পেসিফিকেশন এর নিচের তথ্য / শর্তাবলি"
              helperText="Displays cleanly below বিস্তারিত স্পেসিফিকেশন on Client vehicle details page"
              value={richContent}
              onChange={setRichContent}
            />
          </div>
        </div>

        {/* Side 4 Columns */}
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
                  Shows in &ldquo;এক নজরে আমাদের গাড়িগুলো&rdquo; ({otherFeaturedCount}/6 slots used).
                </p>
              </div>
            </label>
          </div>

          <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6">
            <MultiImageUploader
              label="Vehicle Gallery & Card Thumbnail"
              folder="cars"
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
