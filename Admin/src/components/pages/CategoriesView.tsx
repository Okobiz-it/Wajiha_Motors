"use client";

import { FormEvent, useState } from "react";
import { FolderTree, Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminCategory } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";

export function CategoriesView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);

  if (!db) return null;

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Categories &amp; Subcategories
          </h2>
          <p className="text-xs text-slate-500">
            Create, edit, and delete categories across Car Parts, Car Accessories, Vehicles, and Services.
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
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {db.categories.map((cat) => (
          <div
            key={cat.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#0054A6] text-white text-[10px] font-bold uppercase">
                    {cat.vertical}
                  </span>
                  <h3 className="font-heading text-base font-extrabold text-[#062A53] mt-1">
                    {cat.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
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
                    onClick={() =>
                      persistDb(
                        { ...db, categories: db.categories.filter((c) => c.id !== cat.id) },
                        `Category "${cat.name}" deleted.`
                      )
                    }
                    aria-label={`Delete ${cat.name}`}
                    className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {cat.subcategories.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-white border border-[#DCE3EC] text-xs font-medium text-slate-600"
                  >
                    <FolderTree className="w-3 h-3 text-[#0054A6]" />
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <CategoryModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.categories.some((c) => c.id === saved.id);
            const nextCategories = exists
              ? db.categories.map((c) => (c.id === saved.id ? saved : c))
              : [...db.categories, saved];
            await persistDb(
              { ...db, categories: nextCategories },
              exists ? `Category "${saved.name}" updated.` : `Category "${saved.name}" added.`
            );
            setModalOpen(false);
          }}
        />
      )}
    </div>
  );
}

function CategoryModal({
  initial,
  onSave,
  onClose,
}: {
  initial: AdminCategory | null;
  onSave: (cat: AdminCategory) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [vertical, setVertical] = useState<AdminCategory["vertical"]>(initial?.vertical || "Parts");
  const [subtext, setSubtext] = useState(initial?.subcategories.join(", ") || "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = initial?.id || `cat-${Date.now()}`;
    onSave({
      id,
      name: name.trim(),
      slug: initial?.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      vertical,
      active: initial?.active ?? true,
      subcategories: subtext.split(",").map((s) => s.trim()).filter(Boolean),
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
            placeholder="e.g. Brakes & Rotors"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Vertical *</label>
          <select
            value={vertical}
            onChange={(e) => setVertical(e.target.value as AdminCategory["vertical"])}
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
          >
            <option value="Parts">Car Parts</option>
            <option value="Accessories">Car Accessories</option>
            <option value="Cars">Vehicles (Cars)</option>
            <option value="Services">Auto Services</option>
          </select>
        </div>
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">
            Subcategories (comma-separated)
          </label>
          <input
            value={subtext}
            onChange={(e) => setSubtext(e.target.value)}
            placeholder="3D Mats, Seat Covers, Dashcam"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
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
