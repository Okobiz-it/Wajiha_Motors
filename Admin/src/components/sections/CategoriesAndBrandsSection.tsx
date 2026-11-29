"use client";

import { FormEvent, useState } from "react";
import { Trash2, X } from "lucide-react";
import type { AdminBrand, AdminCategory, AdminDatabase } from "@/types/admin";

interface CategoriesSectionProps {
  db: AdminDatabase;
  persistDb: (next: AdminDatabase, message: string) => void;
}

export function CategoriesSection({ db, persistDb }: CategoriesSectionProps) {
  const [newCatName, setNewCatName] = useState("");
  const [newCatVertical, setNewCatVertical] = useState<"Cars" | "Parts" | "Services">("Parts");
  const [subInputs, setSubInputs] = useState<Record<string, string>>({});

  const handleAddCategory = (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const cat: AdminCategory = {
      id: `cat-${Date.now()}`,
      name: newCatName.trim(),
      slug: newCatName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      vertical: newCatVertical,
      active: true,
      subcategories: [],
    };
    persistDb({ ...db, categories: [...db.categories, cat] }, `Category "${cat.name}" created.`);
    setNewCatName("");
  };

  const handleAddSubcategory = (catId: string) => {
    const val = (subInputs[catId] || "").trim();
    if (!val) return;
    const categories = db.categories.map((c) =>
      c.id === catId && !c.subcategories.includes(val)
        ? { ...c, subcategories: [...c.subcategories, val] }
        : c
    );
    persistDb({ ...db, categories }, `Subcategory "${val}" added.`);
    setSubInputs((prev) => ({ ...prev, [catId]: "" }));
  };

  const handleRemoveSubcategory = (catId: string, sub: string) => {
    const categories = db.categories.map((c) =>
      c.id === catId ? { ...c, subcategories: c.subcategories.filter((s) => s !== sub) } : c
    );
    persistDb({ ...db, categories }, `Subcategory "${sub}" removed.`);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddCategory}
        className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 flex flex-wrap items-end gap-3"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            New Category Name
          </label>
          <input
            required
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="e.g. Suspension & Steering"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Vertical
          </label>
          <select
            value={newCatVertical}
            onChange={(e) => setNewCatVertical(e.target.value as "Cars" | "Parts" | "Services")}
            className="h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
          >
            <option value="Cars">Cars</option>
            <option value="Parts">Parts</option>
            <option value="Services">Services</option>
          </select>
        </div>
        <button
          type="submit"
          className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          + Add Category
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {db.categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#DCE3EC]">
              <div>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#0054A6]/10 text-[#0054A6] text-[10px] font-bold uppercase">
                  {cat.vertical}
                </span>
                <h3 className="font-heading text-lg font-extrabold uppercase text-[#062A53] mt-1">
                  {cat.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  persistDb(
                    { ...db, categories: db.categories.filter((c) => c.id !== cat.id) },
                    `Category "${cat.name}" deleted.`
                  )
                }
                className="p-1.5 rounded-[4px] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase text-slate-400">
                Subcategories ({cat.subcategories.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.subcategories.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-xs font-semibold text-[#062A53]"
                  >
                    <span>{sub}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubcategory(cat.id, sub)}
                      aria-label={`Remove ${sub}`}
                      className="text-slate-400 hover:text-[#D91E2A] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <input
                value={subInputs[cat.id] || ""}
                onChange={(e) =>
                  setSubInputs((prev) => ({ ...prev, [cat.id]: e.target.value }))
                }
                placeholder="Add subcategory..."
                className="flex-1 h-9 px-3 rounded-[4px] border border-[#DCE3EC] text-xs"
              />
              <button
                type="button"
                onClick={() => handleAddSubcategory(cat.id)}
                className="h-9 px-3 rounded-[4px] bg-[#062A53] hover:bg-[#0054A6] text-white text-xs font-bold uppercase cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandsSection({ db, persistDb }: CategoriesSectionProps) {
  const [newBrandName, setNewBrandName] = useState("");
  const [newBrandCountry, setNewBrandCountry] = useState("Japan");
  const [newBrandType, setNewBrandType] = useState<"Vehicles" | "Parts" | "Vehicles & Parts">(
    "Vehicles & Parts"
  );

  const handleAddBrand = (e: FormEvent) => {
    e.preventDefault();
    if (!newBrandName.trim()) return;
    const brand: AdminBrand = {
      id: `brd-${Date.now()}`,
      name: newBrandName.trim(),
      country: newBrandCountry.trim() || "Global",
      type: newBrandType,
      active: true,
    };
    persistDb({ ...db, brands: [...db.brands, brand] }, `Brand "${brand.name}" added.`);
    setNewBrandName("");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddBrand}
        className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 flex flex-wrap items-end gap-3"
      >
        <div className="flex-1 min-w-[180px]">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Brand Name *
          </label>
          <input
            required
            value={newBrandName}
            onChange={(e) => setNewBrandName(e.target.value)}
            placeholder="e.g. Mitsubishi / Michelin"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Origin Country
          </label>
          <input
            value={newBrandCountry}
            onChange={(e) => setNewBrandCountry(e.target.value)}
            placeholder="Japan"
            className="h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Catalog Scope
          </label>
          <select
            value={newBrandType}
            onChange={(e) =>
              setNewBrandType(e.target.value as "Vehicles" | "Parts" | "Vehicles & Parts")
            }
            className="h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
          >
            <option value="Vehicles & Parts">Vehicles &amp; Parts</option>
            <option value="Vehicles">Vehicles</option>
            <option value="Parts">Parts</option>
          </select>
        </div>
        <button
          type="submit"
          className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          + Add Brand
        </button>
      </form>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Brand</th>
              <th className="py-3 px-4">Origin</th>
              <th className="py-3 px-4">Scope</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.brands.map((b) => (
              <tr key={b.id} className="hover:bg-[#F5F7FA]">
                <td className="py-3 px-4 font-bold text-[#062A53]">{b.name}</td>
                <td className="py-3 px-4 text-slate-600">{b.country}</td>
                <td className="py-3 px-4 text-xs font-semibold text-[#0054A6]">{b.type}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-[4px] bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                    Active
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      persistDb(
                        { ...db, brands: db.brands.filter((x) => x.id !== b.id) },
                        `Brand "${b.name}" deleted.`
                      )
                    }
                    className="p-1.5 rounded-[4px] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                    aria-label={`Delete ${b.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
