"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";
import type { AdminBodyType, AdminBrand, AdminCar } from "@/types/admin";
import { ModalWrapper } from "./ModalWrapper";
import { MultiImageUploader } from "../ui/ImageUploader";
import {
  pairsToSpecsRecord,
  SpecPair,
  specsRecordToPairs,
  SpecTableBuilder,
} from "../ui/SpecTableBuilder";
import { RichTextEditor } from "../ui/RichTextEditor";

interface CarFormModalProps {
  initial?: AdminCar | null;
  brands: AdminBrand[];
  bodyTypes: AdminBodyType[];
  featuredCount: number;
  onSave: (car: AdminCar) => void;
  onClose: () => void;
}

export function CarFormModal({
  initial,
  brands,
  bodyTypes,
  featuredCount,
  onSave,
  onClose,
}: CarFormModalProps) {
  const brandOptions = brands.filter(
    (b) => b.active && (b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All")
  );
  const activeBodyTypes = bodyTypes.filter((b) => b.active);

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

  // 4 Car Card Summary Items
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
  const [specRows, setSpecRows] = useState<SpecPair[]>(() => specsRecordToPairs(initial?.specs));
  const [richContent, setRichContent] = useState(initial?.richContent || "");
  const [featured, setFeatured] = useState(Boolean(initial?.featured));
  const [errorMsg, setErrorMsg] = useState("");

  const canToggleFeatured = featured || featuredCount < 6;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setErrorMsg("Please upload at least one vehicle image.");
      return;
    }
    const slug =
      initial?.slug ||
      `${make}-${name}-${year}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const thumbUrl = thumbnail || images[0];
    onSave({
      id: initial?.id || `car-${Date.now()}`,
      slug,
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
      vin: initial?.vin || `WM-${Date.now().toString().slice(-8)}`,
      warranty: initial?.warranty || "1 Year Official Warranty",
      featured,
      images,
      thumbnail: thumbUrl,
      image: thumbUrl,
      specs: pairsToSpecsRecord(specRows),
      richContent,
      description,
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper
      title={initial ? `Edit Vehicle: ${initial.name}` : "Add New Vehicle"}
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 text-sm">
        <MultiImageUploader
          folder="cars"
          images={images}
          thumbnail={thumbnail}
          onChange={(imgs, thumb) => {
            setImages(imgs);
            setThumbnail(thumb);
            setErrorMsg("");
          }}
        />
        {errorMsg && <p className="text-xs font-bold text-[#D91E2A]">{errorMsg}</p>}

        {/* Core Identification & Classification */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Vehicle Title *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Toyota RAV4 Hybrid XLE"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Year *</label>
            <input
              type="number"
              required
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              গাড়ির ধরন (Usage Type) *
            </label>
            <select
              value={usageType}
              onChange={(e) => setUsageType(e.target.value as "Passenger" | "Commercial")}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="Passenger">প্যাসেঞ্জার (Passenger)</option>
              <option value="Commercial">কমার্শিয়াল (Commercial)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Brand *</label>
            <select
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {brandOptions.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Body Type *
            </label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {activeBodyTypes.map((bt) => (
                <option key={bt.id} value={bt.name}>
                  {bt.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Car Card Summary Attributes */}
        <div className="p-4 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0054A6]">
            4 Car Card Items (Shown directly on Vehicle Cards)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                1. Mileage (মাইল) *
              </label>
              <input
                type="number"
                required
                value={mileage}
                onChange={(e) => setMileage(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                2. গাড়ির অবস্থা (Condition) *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as "New" | "Refurbished")}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
              >
                <option value="New">নতুন (New)</option>
                <option value="Refurbished">রিকন্ডিশনড (Refurbished)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                3. Transmission *
              </label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value as "Automatic" | "Manual")}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                4. Fuel Type *
              </label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white"
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Gasoline">Gasoline</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </div>
        </div>

        {/* Subtitle / Overview & Engine Basics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Model</label>
            <input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g. RAV4"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Engine</label>
            <input
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Horsepower / Drivetrain
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={horsepower}
                onChange={(e) => setHorsepower(e.target.value)}
                placeholder="219 HP"
                className="w-full h-10 px-2.5 rounded-[4px] border border-[#DCE3EC]"
              />
              <input
                value={drivetrain}
                onChange={(e) => setDrivetrain(e.target.value)}
                placeholder="AWD"
                className="w-full h-10 px-2.5 rounded-[4px] border border-[#DCE3EC]"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Short Description / Sub-title
          </label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief highlight shown under the car heading..."
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>

        {/* Left & Right 2-Column Specification Table Builder */}
        <SpecTableBuilder
          title="বিস্তারিত স্পেসিফিকেশন (Left & Right Table)"
          addLabel="Add Specification"
          rows={specRows}
          onChange={setSpecRows}
        />

        {/* Rich Text Editor for Content Under Detailed Specifications */}
        <RichTextEditor
          label="Additional Content (Appears Under বিস্তারিত স্পেসিফিকেশন)"
          helperText="Replaces or enriches শর্তাবলি ও তথ্যাবলি on the Client car page"
          value={richContent}
          onChange={setRichContent}
        />

        {/* Featured Toggle (Max 6) */}
        <div className="p-4 rounded-[4px] bg-blue-50/70 border border-blue-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Star className={`w-5 h-5 ${featured ? "text-amber-500 fill-current" : "text-slate-400"}`} />
            <div>
              <p className="font-bold text-[#062A53] text-xs sm:text-sm">
                Show on Homepage (এক নজরে আমাদের গাড়িগুলো)
              </p>
              <p className="text-[11px] text-slate-600">
                Maximum 6 cars can be featured on the homepage ({featuredCount}/6 currently selected).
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
            {initial ? "Save Vehicle" : "Create Vehicle"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
