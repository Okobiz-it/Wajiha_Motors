"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminCategory } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { slugify } from "@/lib/slug";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";

interface VerticalCategoryManagerProps {
  vertical: AdminCategory["vertical"];
  title: string;
  subtitle: string;
  backHref: string;
  backLabel: string;
}

export function VerticalCategoryManager({
  vertical,
  title,
  subtitle,
  backHref,
  backLabel,
}: VerticalCategoryManagerProps) {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const list = db.categories.filter((c) => c.vertical === vertical);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    await persistDb(
      { ...db, categories: db.categories.filter((c) => c.id !== deleteTarget.id) },
      `Category "${deleteTarget.name}" deleted.`
    );
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backLabel}</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            {title}
          </h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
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
          Add Category
        </button>
      </div>

      {list.length === 0 ? (
        <div className="rounded-[4px] border border-dashed border-[#DCE3EC] bg-[#F5F7FA] p-10 text-center text-xs text-slate-500">
          No categories created for this section yet. Click &ldquo;Add Category&rdquo; to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((cat) => (
            <div
              key={cat.id}
              className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 className="font-heading text-base font-extrabold text-[#062A53] truncate">
                  {cat.name}
                </h3>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                    cat.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {cat.active ? "Active" : "Hidden"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(cat);
                    setModalOpen(true);
                  }}
                  aria-label={`Edit ${cat.name}`}
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(cat)}
                  aria-label={`Delete ${cat.name}`}
                  className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <CategoryFormModal
          vertical={vertical}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const prev = db.categories.find((c) => c.id === saved.id);
            const exists = Boolean(prev);
            const nextCategories = exists
              ? db.categories.map((c) => (c.id === saved.id ? saved : c))
              : [...db.categories, saved];
            let nextCars = db.cars;
            let nextParts = db.parts;
            let nextAccessories = db.accessories;
            let nextServices = db.services;
            if (prev && prev.name !== saved.name) {
              const oldLower = prev.name.toLowerCase();
              if (vertical === "Cars") {
                nextCars = db.cars.map((c) =>
                  (c.usageType || "").toLowerCase() === oldLower ? { ...c, usageType: saved.name } : c
                );
              } else if (vertical === "Parts") {
                nextParts = db.parts.map((p) =>
                  p.category.toLowerCase() === oldLower ? { ...p, category: saved.name } : p
                );
              } else if (vertical === "Accessories") {
                nextAccessories = db.accessories.map((a) =>
                  a.category.toLowerCase() === oldLower ? { ...a, category: saved.name } : a
                );
              } else if (vertical === "Services") {
                nextServices = db.services.map((s) =>
                  s.category.toLowerCase() === oldLower ? { ...s, category: saved.name } : s
                );
              }
            }
            const ok = await persistDb(
              {
                ...db,
                categories: nextCategories,
                cars: nextCars,
                parts: nextParts,
                accessories: nextAccessories,
                services: nextServices,
              },
              exists ? `Category "${saved.name}" updated.` : `Category "${saved.name}" added.`
            );
            if (ok) setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Category"
        itemName={deleteTarget?.name}
        description="This action cannot be undone."
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function CategoryFormModal({
  vertical,
  initial,
  onSave,
  onClose,
}: {
  vertical: AdminCategory["vertical"];
  initial: AdminCategory | null;
  onSave: (cat: AdminCategory) => void | Promise<void>;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [active, setActive] = useState(initial?.active ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = initial?.id || `cat-${Date.now()}`;
    onSave({
      id,
      name: name.trim(),
      slug: initial?.slug || slugify(name) || id,
      vertical,
      active,
      subcategories: initial?.subcategories || [],
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Category" : "Add Category"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Category Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter category name..."
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4 accent-[#0054A6]"
          />
          Active &amp; Visible on Storefront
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
            {initial ? "Save Category" : "Create Category"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
