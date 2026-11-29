"use client";

import { FormEvent, useId, useState } from "react";
import type {
  AdminBrand,
  AdminCar,
  AdminCategory,
  AdminPart,
} from "@/types/admin";
import { ModalWrapper } from "@/components/modals/ModalWrapper";
export { ServiceFormModal, SlideFormModal } from "@/components/modals/ServiceAndSlideModals";

export function CarFormModal({
  initial,
  brands,
  onSave,
  onClose,
}: {
  initial?: AdminCar | null;
  brands: AdminBrand[];
  onSave: (car: AdminCar) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [make, setMake] = useState(initial?.make || brands[0]?.name || "Toyota");
  const [model, setModel] = useState(initial?.model || "");
  const [year, setYear] = useState(initial?.year || 2024);
  const [condition, setCondition] = useState<"New" | "Refurbished">(initial?.condition || "New");
  const [vehicleType, setVehicleType] = useState(initial?.vehicleType || "SUV");
  const [mileage, setMileage] = useState(initial?.mileage ?? 15);
  const [transmission, setTransmission] = useState<"Automatic" | "Manual">(
    initial?.transmission || "Automatic"
  );
  const [fuelType, setFuelType] = useState(initial?.fuelType || "Hybrid");
  const [engine, setEngine] = useState(initial?.engine || "2.5L 4-Cyl Hybrid");
  const [horsepower, setHorsepower] = useState(initial?.horsepower || "219 HP");
  const [image, setImage] = useState(
    initial?.image ||
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `car-${Date.now()}`,
      name,
      make,
      model,
      year: Number(year),
      condition,
      vehicleType,
      mileage: Number(mileage),
      transmission,
      fuelType,
      engine,
      horsepower,
      image,
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Vehicle" : "Add New Vehicle"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Vehicle Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Toyota RAV4 Hybrid XLE"
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Brand *</label>
            <select
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Model *</label>
            <input
              required
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="RAV4"
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Year *</label>
            <input
              type="number"
              required
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as "New" | "Refurbished")}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="New">New</option>
              <option value="Refurbished">Refurbished</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Body Type</label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {["SUV", "Sedan", "Hatchback", "Truck", "Coupe"].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Mileage</label>
            <input
              type="number"
              value={mileage}
              onChange={(e) => setMileage(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Transmission</label>
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value as "Automatic" | "Manual")}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Fuel Type</label>
            <input
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Engine</label>
            <input
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Horsepower</label>
            <input
              value={horsepower}
              onChange={(e) => setHorsepower(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Image URL *</label>
          <input
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] text-xs"
          />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold uppercase text-xs tracking-wider cursor-pointer"
          >
            Save Vehicle
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

export function PartFormModal({
  initial,
  categories,
  brands,
  onSave,
  onClose,
}: {
  initial?: AdminPart | null;
  categories: AdminCategory[];
  brands: AdminBrand[];
  onSave: (part: AdminPart) => void;
  onClose: () => void;
}) {
  const uid = useId();
  const partCats = categories.filter((c) => c.vertical === "Parts");
  const [name, setName] = useState(initial?.name || "");
  const [sku, setSku] = useState(initial?.sku || "FT-PRT-1001");
  const [brand, setBrand] = useState(initial?.brand || brands.find((b) => b.type.includes("Parts"))?.name || "Brembo");
  const [category, setCategory] = useState(initial?.category || partCats[0]?.name || "Brakes & Rotors");
  const [subcategory, setSubcategory] = useState(initial?.subcategory || "");
  const [price, setPrice] = useState(initial?.price ?? 199);
  const [mrp, setMrp] = useState(initial?.mrp ?? 249);
  const [stockCount, setStockCount] = useState(initial?.stockCount ?? 15);
  const [image, setImage] = useState(
    initial?.image ||
      "https://plus.unsplash.com/premium_photo-1683141586561-778441f982d0?auto=format&fit=crop&w=1200&q=80"
  );

  const activeCatObj = partCats.find((c) => c.name === category);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `part-${uid.replace(/:/g, "")}`,
      name,
      sku,
      brand,
      category,
      subcategory: subcategory || activeCatObj?.subcategories[0] || "",
      price: Number(price),
      mrp: Number(mrp),
      stockCount: Number(stockCount),
      inStock: Number(stockCount) > 0,
      image,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Auto Part" : "Add New Auto Part"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Part Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Brembo Drilled Brake Rotor Pair"
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SKU *</label>
            <input
              required
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Brand *</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              {partCats.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subcategory</label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] bg-white"
            >
              <option value="">Default</option>
              {(activeCatObj?.subcategories || []).map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Price (৳) *</label>
            <input
              type="number"
              step="0.01"
              required
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">MRP (৳) *</label>
            <input
              type="number"
              step="0.01"
              required
              value={mrp}
              onChange={(e) => setMrp(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Stock Qty *</label>
            <input
              type="number"
              required
              value={stockCount}
              onChange={(e) => setStockCount(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Image URL *</label>
          <input
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-3 py-2 rounded-[4px] border border-[#DCE3EC] text-xs"
          />
        </div>
        <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[#DCE3EC] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold uppercase text-xs tracking-wider cursor-pointer"
          >
            Save Part
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
