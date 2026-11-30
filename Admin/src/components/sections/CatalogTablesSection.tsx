"use client";

import Image from "next/image";
import { Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import type { AdminCar, AdminDatabase, AdminPart, AdminService } from "@/types/admin";
import { deleteUploadedMedia } from "../ui/ImageUploader";

interface CatalogSectionBaseProps {
  db: AdminDatabase;
  persistDb: (next: AdminDatabase, message: string) => void;
}

export function CarsTableSection({
  db,
  searchTerm,
  setSearchTerm,
  persistDb,
  onEditCar,
}: CatalogSectionBaseProps & {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onEditCar: (car: AdminCar | null) => void;
}) {
  const featuredCount = db.cars.filter((c) => c.featured).length;

  const handleDelete = async (car: AdminCar) => {
    const imgs = car.images?.length ? car.images : car.image ? [car.image] : [];
    await persistDb(
      { ...db, cars: db.cars.filter((x) => x.id !== car.id) },
      `Removed ${car.name}.`
    );
    await deleteUploadedMedia(imgs);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search vehicles by name, brand, or body type..."
              className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-blue-50 text-[#0054A6] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
            Featured: {featuredCount}/6
          </span>
        </div>
        <button
          type="button"
          onClick={() => onEditCar(null)}
          className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Vehicle
        </button>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Vehicle</th>
              <th className="py-3 px-4">Usage / Body</th>
              <th className="py-3 px-4">Condition</th>
              <th className="py-3 px-4">4 Card Items</th>
              <th className="py-3 px-4">Homepage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.cars
              .filter((c) =>
                `${c.name} ${c.make} ${c.vehicleType} ${c.usageType}`
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              )
              .map((car) => {
                const thumb = car.thumbnail || car.image || car.images?.[0] || "/images/hero-banner.jpg";
                return (
                  <tr key={car.id} className="hover:bg-[#F5F7FA]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                          <Image src={thumb} alt={car.name} fill sizes="56px" className="object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-[#062A53]">
                            {car.year} {car.name}
                          </p>
                          <p className="text-xs text-slate-500">{car.make}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      <span className="font-bold text-[#062A53] block">{car.usageType}</span>
                      <span>{car.vehicleType}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-[4px] text-[11px] font-bold uppercase ${
                          car.condition === "New"
                            ? "bg-[#D91E2A] text-white"
                            : "bg-[#0054A6] text-white"
                        }`}
                      >
                        {car.condition}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {car.mileage.toLocaleString()} mi • {car.transmission} • {car.fuelType}
                    </td>
                    <td className="py-3 px-4">
                      {car.featured ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-amber-100 text-amber-800 text-[11px] font-bold">
                          <Star className="w-3 h-3 fill-current" /> Featured
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Catalog</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => onEditCar(car)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                        aria-label={`Edit ${car.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(car)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${car.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Shared catalog table for both Car Parts and Car Accessories.
 */
export function PartsTableSection({
  mode,
  db,
  searchTerm,
  setSearchTerm,
  persistDb,
  onEditItem,
}: CatalogSectionBaseProps & {
  mode: "parts" | "accessories";
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onEditItem: (item: AdminPart | null) => void;
}) {
  const isAccessory = mode === "accessories";
  const items = isAccessory ? db.accessories : db.parts;
  const featuredCount = items.filter((p) => p.featured).length;

  const handleDelete = async (item: AdminPart) => {
    const imgs = item.images?.length ? item.images : item.image ? [item.image] : [];
    const nextDb = isAccessory
      ? { ...db, accessories: db.accessories.filter((x) => x.id !== item.id) }
      : { ...db, parts: db.parts.filter((x) => x.id !== item.id) };
    await persistDb(nextDb, `Removed ${item.name}.`);
    await deleteUploadedMedia(imgs);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${isAccessory ? "accessories" : "parts"} by name, SKU, or brand...`}
              className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-blue-50 text-[#0054A6] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
            Featured: {featuredCount}/6
          </span>
        </div>
        <button
          type="button"
          onClick={() => onEditItem(null)}
          className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {isAccessory ? "Add Accessory" : "Add Auto Part"}
        </button>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">{isAccessory ? "Accessory" : "Part"}</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Price / MRP</th>
              <th className="py-3 px-4">Homepage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {items
              .filter((p) =>
                `${p.name} ${p.sku} ${p.brand} ${p.category}`
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              )
              .map((item) => {
                const thumb = item.thumbnail || item.image || item.images?.[0] || "/images/hero-banner.jpg";
                return (
                  <tr key={item.id} className="hover:bg-[#F5F7FA]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                          <Image src={thumb} alt={item.name} fill sizes="48px" className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-[#062A53] truncate max-w-xs">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            {item.brand} • {item.sku}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">{item.category}</td>
                    <td className="py-3 px-4 tabular-nums">
                      <span className="font-bold text-[#D91E2A]">৳{item.price.toFixed(2)}</span>
                      {item.mrp > item.price && (
                        <span className="text-xs text-slate-400 line-through ml-1.5">
                          ৳{item.mrp.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {item.featured ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-amber-100 text-amber-800 text-[11px] font-bold">
                          <Star className="w-3 h-3 fill-current" /> Featured
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Catalog</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => onEditItem(item)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ServicesGridSection({
  db,
  persistDb,
  onEditService,
}: CatalogSectionBaseProps & {
  onEditService: (srv: AdminService | null) => void;
}) {
  const featuredCount = db.services.filter((s) => s.featured).length;

  const handleDelete = async (srv: AdminService) => {
    const imgs = srv.images?.length ? srv.images : srv.image ? [srv.image] : [];
    await persistDb(
      { ...db, services: db.services.filter((x) => x.id !== srv.id) },
      `Removed ${srv.name}.`
    );
    await deleteUploadedMedia(imgs);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Auto Services &amp; Combos
          </h2>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-blue-50 text-[#0054A6] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
            Featured: {featuredCount}/3
          </span>
        </div>
        <button
          type="button"
          onClick={() => onEditService(null)}
          className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {db.services.map((srv) => {
          const thumb = srv.thumbnail || srv.image || srv.images?.[0] || "/images/hero-banner.jpg";
          return (
            <div
              key={srv.id}
              className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-36 bg-[#062A53]">
                  <Image src={thumb} alt={srv.name} fill sizes="360px" className="object-cover" />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-[#0054A6] text-white text-[10px] font-bold uppercase">
                    {srv.category}
                  </span>
                  {srv.featured && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-amber-400 text-[#062A53] text-[10px] font-bold uppercase inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-heading text-lg font-extrabold text-[#062A53]">{srv.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{srv.subtitle}</p>
                  <p className="font-heading text-xl font-extrabold text-[#D91E2A] tabular-nums pt-1">
                    ৳{srv.basePrice.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 bg-white border-t border-[#DCE3EC] flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => onEditService(srv)}
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                  aria-label={`Edit ${srv.name}`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(srv)}
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                  aria-label={`Delete ${srv.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
