"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminBrand } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";

interface BrandsViewProps {
  mode?: "homepage" | "vehicles" | "parts" | "accessories";
  backHref?: string;
  backLabel?: string;
}

export function BrandsView({
  mode = "homepage",
  backHref,
  backLabel,
}: BrandsViewProps) {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBrand | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBrand | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const isSimple = mode !== "homepage";

  const filteredBrands = db.brands.filter((b) => {
    if (mode === "parts") {
      return b.type === "Parts" || b.type === "Vehicles & Parts" || b.type === "All";
    }
    if (mode === "accessories") {
      return b.type === "Accessories" || b.type === "All";
    }
    return b.type === "Vehicles" || b.type === "Vehicles & Parts" || b.type === "All";
  });

  const heading =
    mode === "vehicles"
      ? "Vehicle (Car) Brands"
      : mode === "parts"
        ? "Car Parts Brands"
        : mode === "accessories"
          ? "Car Accessories Brands"
          : "Popular Brands (Homepage Showcase & Vehicles)";

  const description =
    mode === "vehicles"
      ? "Create, edit, or delete vehicle brands synced with Car Create/Edit and Client /cars filters."
      : mode === "parts"
        ? "Create, edit, or delete brands available for Car Parts & Client /parts filters."
        : mode === "accessories"
          ? "Create, edit, or delete brands available for Car Accessories & Client /accessories filters."
          : "Upload brand logo + brand name to display in Homepage “জনপ্রিয় ব্র্যান্ডসমূহ” and Vehicle selectors.";

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const ok = await persistDb(
      { ...db, brands: db.brands.filter((x) => x.id !== deleteTarget.id) },
      `Brand "${deleteTarget.name}" removed.`
    );
    if (ok && deleteTarget.logo) await deleteUploadedMedia(deleteTarget.logo);
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{backLabel}</span>
            </Link>
          )}
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {heading}
          </h2>
          <p className="text-xs text-slate-500">{description}</p>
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
        {filteredBrands.map((brand) => (
          <div
            key={brand.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex items-center justify-between gap-3"
          >
            {isSimple ? (
              <div className="min-w-0">
                <p className="font-heading text-base font-extrabold text-[#062A53] truncate">
                  {brand.name}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                    brand.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {brand.active ? "Active" : "Hidden"}
                </span>
              </div>
            ) : (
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
            )}
            <div className={`flex ${isSimple ? "items-center" : "flex-col"} gap-1.5 shrink-0`}>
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
                onClick={() => setDeleteTarget(brand)}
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
          mode={mode}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.brands.some((b) => b.id === saved.id);
            const nextBrands = exists
              ? db.brands.map((b) => (b.id === saved.id ? saved : b))
              : [saved, ...db.brands];
            const ok = await persistDb(
              { ...db, brands: nextBrands },
              exists ? `Brand "${saved.name}" updated.` : `Brand "${saved.name}" added.`
            );
            if (ok) setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Brand"
        itemName={deleteTarget?.name}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function BrandFormModal({
  mode,
  initial,
  onSave,
  onClose,
}: {
  mode: "homepage" | "vehicles" | "parts" | "accessories";
  initial: AdminBrand | null;
  onSave: (brand: AdminBrand) => void | Promise<void>;
  onClose: () => void;
}) {
  const isSimple = mode !== "homepage";
  const defaultType: AdminBrand["type"] =
    mode === "parts"
      ? "Parts"
      : mode === "accessories"
        ? "Accessories"
        : mode === "vehicles"
          ? "Vehicles"
          : "Vehicles & Parts";
  const [name, setName] = useState(initial?.name || "");
  const [country, setCountry] = useState(initial?.country || "Japan");
  const [type, setType] = useState<AdminBrand["type"]>(initial?.type || defaultType);
  const [logo, setLogo] = useState(initial?.logo || "");
  const [showOnHome, setShowOnHome] = useState(initial?.showOnHome ?? mode === "homepage");
  const [active, setActive] = useState(initial?.active ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: initial?.id || `brd-${Date.now()}`,
      name: name.trim(),
      country: country.trim(),
      type,
      logo,
      showOnHome,
      active,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Brand" : "Add Brand"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {!isSimple && (
          <SingleImageUploader
            label="Brand Logo Image"
            helperText="Transparent PNG/WebP recommended (e.g. 240 × 120 px)"
            folder="brands"
            maxWidth={480}
            aspectClass="aspect-[16/7]"
            value={logo}
            onChange={setLogo}
          />
        )}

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

        {isSimple ? (
          <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="w-4 h-4 accent-[#0054A6]"
            />
            Active &amp; Visible on Storefront
          </label>
        ) : (
          <>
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
          </>
        )}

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
