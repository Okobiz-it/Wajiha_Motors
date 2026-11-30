"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminBrand } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";

export function BrandsView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBrand | null>(null);

  if (!db) return null;

  const handleDelete = async (brand: AdminBrand) => {
    await persistDb(
      { ...db, brands: db.brands.filter((x) => x.id !== brand.id) },
      `Brand "${brand.name}" removed.`
    );
    if (brand.logo) await deleteUploadedMedia(brand.logo);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Automotive &amp; Parts Brands
          </h2>
          <p className="text-xs text-slate-500">
            Upload brand logo + brand name to display in Homepage &ldquo;জনপ্রিয় ব্র্যান্ডসমূহ&rdquo; and selectors.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="h-10 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Brand
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {db.brands.map((brand) => (
          <div
            key={brand.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-16 h-12 rounded-[4px] bg-white border border-[#DCE3EC] flex items-center justify-center overflow-hidden shrink-0">
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={64}
                    height={48}
                    className="w-full h-full object-contain p-1"
                  />
                ) : (
                  <span className="font-heading font-bold text-xs text-slate-400">LOGO</span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-heading text-base font-extrabold text-[#062A53] truncate">
                  {brand.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {brand.country} • {brand.type}
                </p>
                {brand.showOnHome !== false && (
                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded-[4px] bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">
                    Homepage Visible
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditing(brand);
                  setModalOpen(true);
                }}
                aria-label={`Edit ${brand.name}`}
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(brand)}
                aria-label={`Delete ${brand.name}`}
                className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <BrandFormModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.brands.some((b) => b.id === saved.id);
            const nextBrands = exists
              ? db.brands.map((b) => (b.id === saved.id ? saved : b))
              : [saved, ...db.brands];
            await persistDb(
              { ...db, brands: nextBrands },
              exists ? `Brand "${saved.name}" updated.` : `Brand "${saved.name}" added.`
            );
            setModalOpen(false);
          }}
        />
      )}
    </div>
  );
}

function BrandFormModal({
  initial,
  onSave,
  onClose,
}: {
  initial: AdminBrand | null;
  onSave: (brand: AdminBrand) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [country, setCountry] = useState(initial?.country || "Japan");
  const [type, setType] = useState<AdminBrand["type"]>(initial?.type || "Vehicles & Parts");
  const [logo, setLogo] = useState(initial?.logo || "");
  const [showOnHome, setShowOnHome] = useState(initial?.showOnHome ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `brd-${Date.now()}`,
      name: name.trim(),
      country: country.trim(),
      type,
      logo,
      showOnHome,
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Brand" : "Add Brand"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <SingleImageUploader
          label="Brand Logo Image"
          helperText="Transparent PNG/WebP recommended (e.g. 240 × 120 px)"
          folder="brands"
          maxWidth={480}
          aspectClass="aspect-[16/7]"
          value={logo}
          onChange={setLogo}
        />

        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Brand Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TOYOTA"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Country</label>
            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Scope</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as AdminBrand["type"])}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
            >
              <option value="Vehicles">Vehicles Only</option>
              <option value="Parts">Parts Only</option>
              <option value="Accessories">Accessories Only</option>
              <option value="Vehicles & Parts">Vehicles &amp; Parts</option>
              <option value="All">All Categories</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
          <input
            type="checkbox"
            checked={showOnHome}
            onChange={(e) => setShowOnHome(e.target.checked)}
            className="w-4 h-4 accent-[#0054A6]"
          />
          Show in Homepage &ldquo;জনপ্রিয় ব্র্যান্ডসমূহ&rdquo;
        </label>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] font-bold text-slate-600 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] text-white font-heading font-bold uppercase tracking-wider cursor-pointer"
          >
            {initial ? "Save Brand" : "Add Brand"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
