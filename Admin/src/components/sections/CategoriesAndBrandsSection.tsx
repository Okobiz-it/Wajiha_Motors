"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import type {
  AdminBodyType,
  AdminBrand,
  AdminCategory,
  AdminDatabase,
} from "@/types/admin";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";

interface CategoriesAndBrandsProps {
  db: AdminDatabase;
  persistDb: (next: AdminDatabase, message: string) => void;
}

export function CategoriesSection({ db, persistDb }: CategoriesAndBrandsProps) {
  const [newCatName, setNewCatName] = useState("");
  const [newCatVertical, setNewCatVertical] = useState<"Cars" | "Parts" | "Accessories" | "Services">("Parts");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editVertical, setEditVertical] = useState<"Cars" | "Parts" | "Accessories" | "Services">("Parts");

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

  const handleSaveEdit = (catId: string) => {
    if (!editName.trim()) return;
    const categories = db.categories.map((c) =>
      c.id === catId ? { ...c, name: editName.trim(), vertical: editVertical } : c
    );
    persistDb({ ...db, categories }, "Category updated.");
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddCategory}
        className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 flex flex-wrap items-end gap-3"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Category Name *
          </label>
          <input
            required
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="e.g. Brakes & Rotors / Interiors"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Vertical</label>
          <select
            value={newCatVertical}
            onChange={(e) =>
              setNewCatVertical(e.target.value as "Cars" | "Parts" | "Accessories" | "Services")
            }
            className="h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
          >
            <option value="Parts">Car Parts</option>
            <option value="Accessories">Car Accessories</option>
            <option value="Cars">Vehicles</option>
            <option value="Services">Auto Services</option>
          </select>
        </div>
        <button
          type="submit"
          className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          + Add Category
        </button>
      </form>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Category Name</th>
              <th className="py-3 px-4">Vertical</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-[#F5F7FA]">
                <td className="py-3 px-4 font-bold text-[#062A53]">
                  {editingId === cat.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="h-9 px-2.5 rounded-[4px] border border-[#0054A6] text-sm w-full max-w-xs"
                    />
                  ) : (
                    cat.name
                  )}
                </td>
                <td className="py-3 px-4">
                  {editingId === cat.id ? (
                    <select
                      value={editVertical}
                      onChange={(e) =>
                        setEditVertical(
                          e.target.value as "Cars" | "Parts" | "Accessories" | "Services"
                        )
                      }
                      className="h-9 px-2.5 rounded-[4px] border border-[#0054A6] bg-white text-xs"
                    >
                      <option value="Parts">Parts</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Cars">Cars</option>
                      <option value="Services">Services</option>
                    </select>
                  ) : (
                    <span className="px-2 py-0.5 rounded-[4px] bg-[#0054A6]/10 text-[#0054A6] text-[11px] font-bold uppercase">
                      {cat.vertical}
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-right space-x-1.5">
                  {editingId === cat.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(cat.id)}
                        className="p-1.5 rounded-[4px] bg-emerald-600 text-white cursor-pointer"
                        aria-label="Save category"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-slate-500 cursor-pointer"
                        aria-label="Cancel edit"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(cat.id);
                          setEditName(cat.name);
                          setEditVertical(cat.vertical);
                        }}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                        aria-label={`Edit ${cat.name}`}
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
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BrandsSection({ db, persistDb }: CategoriesAndBrandsProps) {
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [tagline, setTagline] = useState("");
  const [country, setCountry] = useState("Japan");
  const [type, setType] = useState<AdminBrand["type"]>("All");
  const [showOnHome, setShowOnHome] = useState(true);
  const [editingBrandId, setEditingBrandId] = useState<string | null>(null);

  const resetForm = () => {
    setEditingBrandId(null);
    setName("");
    setLogo("");
    setTagline("");
    setCountry("Japan");
    setType("All");
    setShowOnHome(true);
  };

  const handleSaveBrand = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editingBrandId) {
      const brands = db.brands.map((b) =>
        b.id === editingBrandId
          ? { ...b, name: name.trim(), logo, tagline: tagline.trim(), country, type, showOnHome }
          : b
      );
      persistDb({ ...db, brands }, `Brand "${name.trim()}" updated.`);
    } else {
      const brand: AdminBrand = {
        id: `brd-${Date.now()}`,
        name: name.trim(),
        logo,
        tagline: tagline.trim() || "Genuine Partner",
        country: country.trim() || "Global",
        type,
        showOnHome,
        active: true,
      };
      persistDb({ ...db, brands: [...db.brands, brand] }, `Brand "${brand.name}" created.`);
    }
    resetForm();
  };

  const handleDeleteBrand = async (brand: AdminBrand) => {
    await persistDb(
      { ...db, brands: db.brands.filter((b) => b.id !== brand.id) },
      `Brand "${brand.name}" deleted.`
    );
    if (brand.logo) await deleteUploadedMedia(brand.logo);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveBrand}
        className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-base font-extrabold uppercase text-[#062A53]">
            {editingBrandId ? "Edit Brand & Logo" : "Add Brand / Homepage Partner Logo"}
          </h3>
          {editingBrandId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-slate-500 hover:text-[#D91E2A] cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4">
            <SingleImageUploader
              label="Brand Logo Image"
              ratioHint="Square / Wide PNG/WebP"
              folder="brands"
              maxWidth={600}
              previewAspect="aspect-[16/9]"
              value={logo}
              onChange={setLogo}
            />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Brand Name *
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. TOYOTA / EICHER / TATA"
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Scope
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AdminBrand["type"])}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-white text-sm"
              >
                <option value="All">All (Vehicles, Parts &amp; Accessories)</option>
                <option value="Vehicles">Vehicles Only</option>
                <option value="Parts">Parts Only</option>
                <option value="Accessories">Accessories Only</option>
                <option value="Vehicles & Parts">Vehicles &amp; Parts</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Origin Country
              </label>
              <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
              />
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 h-10 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] w-full cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOnHome}
                  onChange={(e) => setShowOnHome(e.target.checked)}
                  className="w-4 h-4 accent-[#0054A6]"
                />
                <span className="text-xs font-bold text-[#062A53]">Show in জনপ্রিয় ব্র্যান্ডসমূহ</span>
              </label>
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="h-10 px-6 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                {editingBrandId ? "Save Brand Changes" : "+ Add Brand"}
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {db.brands.map((brand) => (
          <div
            key={brand.id}
            className="bg-white rounded-[4px] border border-[#DCE3EC] p-4 flex flex-col items-center text-center gap-3"
          >
            <div className="relative w-24 h-14 bg-[#F5F7FA] rounded-[4px] border border-[#DCE3EC] flex items-center justify-center overflow-hidden p-1.5">
              {brand.logo ? (
                <Image src={brand.logo} alt={brand.name} fill sizes="96px" className="object-contain p-1" />
              ) : (
                <span className="font-heading font-extrabold text-xs text-[#0054A6]">
                  {brand.name}
                </span>
              )}
            </div>
            <div className="min-w-0 w-full">
              <p className="font-heading font-bold text-sm text-[#062A53] truncate">{brand.name}</p>
              <p className="text-[11px] text-slate-400">{brand.type}</p>
            </div>
            <div className="flex items-center gap-1.5 pt-2 border-t border-[#DCE3EC] w-full justify-center">
              <button
                type="button"
                onClick={() => {
                  setEditingBrandId(brand.id);
                  setName(brand.name);
                  setLogo(brand.logo || "");
                  setTagline(brand.tagline || "");
                  setCountry(brand.country);
                  setType(brand.type);
                  setShowOnHome(brand.showOnHome ?? true);
                }}
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                aria-label={`Edit ${brand.name}`}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDeleteBrand(brand)}
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                aria-label={`Delete ${brand.name}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BodyTypesSection({ db, persistDb }: CategoriesAndBrandsProps) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const bt: AdminBodyType = {
      id: `bt-${Date.now()}`,
      name: newName.trim(),
      active: true,
    };
    persistDb({ ...db, bodyTypes: [...db.bodyTypes, bt] }, `Body Type "${bt.name}" created.`);
    setNewName("");
  };

  const handleSaveEdit = (id: string) => {
    if (!editName.trim()) return;
    const bodyTypes = db.bodyTypes.map((b) =>
      b.id === id ? { ...b, name: editName.trim() } : b
    );
    persistDb({ ...db, bodyTypes }, "Body type updated.");
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-[4px] border border-[#DCE3EC] p-5 flex flex-wrap items-end gap-3"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Vehicle Body Type Name *
          </label>
          <input
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. SUV, Sedan, Pickup Truck, Microbus"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <button
          type="submit"
          className="h-10 px-5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          + Add Body Type
        </button>
      </form>

      <div className="bg-white rounded-[4px] border border-[#DCE3EC] overflow-hidden max-w-2xl">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Body Type</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.bodyTypes.map((bt) => (
              <tr key={bt.id} className="hover:bg-[#F5F7FA]">
                <td className="py-3 px-4 font-bold text-[#062A53]">
                  {editingId === bt.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="h-9 px-2.5 rounded-[4px] border border-[#0054A6] text-sm"
                    />
                  ) : (
                    bt.name
                  )}
                </td>
                <td className="py-3 px-4 text-right space-x-1.5">
                  {editingId === bt.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(bt.id)}
                        className="p-1.5 rounded-[4px] bg-emerald-600 text-white cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-slate-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(bt.id);
                          setEditName(bt.name);
                        }}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                        aria-label={`Edit ${bt.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          persistDb(
                            { ...db, bodyTypes: db.bodyTypes.filter((x) => x.id !== bt.id) },
                            `Body Type "${bt.name}" deleted.`
                          )
                        }
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${bt.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
