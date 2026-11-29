"use client";

import Image from "next/image";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { AdminCar, AdminDatabase, AdminPart, AdminService } from "@/types/admin";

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
  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search vehicles by name or brand..."
            className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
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
              <th className="py-3 px-4">Condition</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Specs</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.cars
              .filter((c) =>
                `${c.name} ${c.make} ${c.vehicleType}`.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((car) => (
                <tr key={car.id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                        <Image src={car.image} alt={car.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-[#062A53]">
                          {car.year} {car.name}
                        </p>
                        <p className="text-xs text-slate-500">{car.make}</p>
                      </div>
                    </div>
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
                  <td className="py-3 px-4 text-slate-600">{car.vehicleType}</td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    {car.transmission} • {car.mileage.toLocaleString()} mi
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
                      onClick={() =>
                        persistDb(
                          { ...db, cars: db.cars.filter((x) => x.id !== car.id) },
                          `Removed ${car.name}.`
                        )
                      }
                      className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                      aria-label={`Delete ${car.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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

export function PartsTableSection({
  db,
  searchTerm,
  setSearchTerm,
  persistDb,
  onEditPart,
}: CatalogSectionBaseProps & {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onEditPart: (part: AdminPart | null) => void;
}) {
  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search parts by name, SKU, or brand..."
            className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <button
          type="button"
          onClick={() => onEditPart(null)}
          className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Auto Part
        </button>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 px-4">Part</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {db.parts
              .filter((p) =>
                `${p.name} ${p.sku} ${p.brand} ${p.category}`
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              )
              .map((part) => (
                <tr key={part.id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                        <Image src={part.image} alt={part.name} fill sizes="48px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-[#062A53]">{part.name}</p>
                        <p className="text-xs text-slate-500">
                          {part.brand} • {part.sku}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    {part.category}
                    {part.subcategory ? ` / ${part.subcategory}` : ""}
                  </td>
                  <td className="py-3 px-4 font-bold text-[#D91E2A] tabular-nums">
                    ৳{part.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold">
                    {part.inStock ? `${part.stockCount} in stock` : "Out of Stock"}
                  </td>
                  <td className="py-3 px-4 text-right space-x-1.5">
                    <button
                      type="button"
                      onClick={() => onEditPart(part)}
                      className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                      aria-label={`Edit ${part.name}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        persistDb(
                          { ...db, parts: db.parts.filter((x) => x.id !== part.id) },
                          `Removed ${part.name}.`
                        )
                      }
                      className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                      aria-label={`Delete ${part.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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

export function ServicesGridSection({
  db,
  persistDb,
  onEditService,
}: CatalogSectionBaseProps & {
  onEditService: (srv: AdminService | null) => void;
}) {
  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
          Auto Services &amp; Combos
        </h2>
        <button
          type="button"
          onClick={() => onEditService(null)}
          className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {db.services.map((srv) => (
          <div
            key={srv.id}
            className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative h-36 bg-[#062A53]">
                <Image src={srv.image} alt={srv.name} fill sizes="320px" className="object-cover" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-[#D91E2A] text-white text-[10px] font-bold uppercase">
                  {srv.badge}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase text-[#0054A6]">{srv.category}</p>
                <p className="font-heading text-lg font-extrabold text-[#062A53]">{srv.name}</p>
                <p className="font-heading text-2xl font-extrabold text-[#D91E2A] tabular-nums">
                  ৳{srv.basePrice.toLocaleString()}
                </p>
                <p className="text-xs text-slate-500">
                  {srv.duration} • {srv.warranty}
                </p>
              </div>
            </div>
            <div className="px-4 py-3 bg-white border-t border-[#DCE3EC] flex justify-end gap-2">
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
                onClick={() =>
                  persistDb(
                    { ...db, services: db.services.filter((x) => x.id !== srv.id) },
                    `Removed ${srv.name}.`
                  )
                }
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                aria-label={`Delete ${srv.name}`}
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
