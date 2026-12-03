"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Award, FolderTree, GripVertical, Layers, Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import type { AdminCar, AdminPart } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { moveToPageEdge, reorderByIds } from "@/lib/reorder";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { deleteUploadedMedia } from "../ui/ImageUploader";
import { PaginationBar } from "../ui/PaginationBar";

const PAGE_SIZE = 10;

export function CarsListView() {
  const { db, persistDb, notify } = useAdminDb();
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AdminCar | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  if (!db) return null;

  const filtered = db.cars.filter((c) =>
    `${c.name} ${c.make} ${c.vehicleType} ${c.usageType}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  const safePage = Math.min(page, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const featuredCount = db.cars.filter((c) => c.featured).length;

  const toggleFeatured = (car: AdminCar) => {
    if (!car.featured && featuredCount >= 6) {
      notify("Maximum 6 featured cars allowed on Homepage.");
      return;
    }
    persistDb(
      { ...db, cars: db.cars.map((c) => (c.id === car.id ? { ...c, featured: !c.featured } : c)) },
      car.featured ? `Removed "${car.name}" from Homepage.` : `Marked "${car.name}" Featured.`
    );
  };

  const handleReorder = (targetId: string) => {
    if (!draggingId) return;
    const next = reorderByIds(db.cars, draggingId, targetId);
    setDraggingId(null);
    setDragOverId(null);
    if (next) persistDb({ ...db, cars: next }, "Vehicle display order updated.");
  };

  const handleDropOnPage = (targetPage: number) => {
    if (!draggingId) return;
    const next = moveToPageEdge(db.cars, draggingId, targetPage, PAGE_SIZE);
    setDraggingId(null);
    setDragOverId(null);
    if (next) persistDb({ ...db, cars: next }, `Moved vehicle to page ${targetPage}.`);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const imgs = deleteTarget.images?.length
      ? deleteTarget.images
      : deleteTarget.image
        ? [deleteTarget.image]
        : [];
    const ok = await persistDb(
      { ...db, cars: db.cars.filter((c) => c.id !== deleteTarget.id) },
      `Deleted "${deleteTarget.name}".`
    );
    if (ok) await deleteUploadedMedia(imgs);
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Search vehicles by name, brand, body type..."
            className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/cars/body-types"
            className="h-10 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-[#0054A6]" />
            Body Types
          </Link>
          <Link
            href="/cars/categories"
            className="h-10 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-[#0054A6]" />
            Car Brands
          </Link>
          <span className="text-xs font-bold text-slate-500 px-1">Featured: {featuredCount}/6</span>
          <Link
            href="/cars/new"
            className="h-10 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Vehicle
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 pl-3 pr-1 w-8" aria-label="Reorder" />
              <th className="py-3 px-4">Vehicle</th>
              <th className="py-3 px-4">Type / Body</th>
              <th className="py-3 px-4">Condition</th>
              <th className="py-3 px-4">Homepage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {paged.map((car) => {
              const thumb = car.thumbnail || car.image || car.images?.[0] || "/images/wm-icon.png";
              const isDragging = draggingId === car.id;
              const isDragOver = dragOverId === car.id && draggingId !== car.id;
              return (
                <tr
                  key={car.id}
                  draggable
                  onDragStart={() => setDraggingId(car.id)}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverId(null);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverId(car.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleReorder(car.id);
                  }}
                  className={`hover:bg-[#F5F7FA] transition-colors ${
                    isDragging ? "opacity-45 bg-blue-50/40" : ""
                  } ${isDragOver ? "ring-2 ring-inset ring-[#0054A6] bg-blue-50/60" : ""}`}
                >
                  <td className="py-3 pl-3 pr-1 text-slate-400 cursor-grab active:cursor-grabbing" title="Drag to reorder">
                    <GripVertical className="w-4 h-4" aria-hidden="true" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                        <Image src={thumb} alt={car.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-[#062A53]">
                          {car.name}
                        </p>
                        <p className="text-xs text-slate-500">{car.make}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-bold text-[#062A53] block">{car.usageType}</span>
                    <span className="text-slate-500">{car.vehicleType}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-[4px] text-[11px] font-bold uppercase ${
                        car.condition === "New"
                          ? "bg-red-100 text-[#D91E2A]"
                          : "bg-blue-100 text-[#0054A6]"
                      }`}
                    >
                      {car.condition === "New" ? "নতুন" : "রিকন্ডিশনড"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(car)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[11px] font-bold cursor-pointer border ${
                        car.featured
                          ? "bg-amber-50 border-amber-300 text-amber-700"
                          : "bg-white border-[#DCE3EC] text-slate-500 hover:border-[#0054A6]"
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${car.featured ? "fill-amber-400 text-amber-500" : ""}`} />
                      {car.featured ? "Featured" : "Standard"}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Link
                      href={`/cars/${car.id}/edit`}
                      aria-label={`Edit ${car.name}`}
                      className="inline-flex items-center p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(car)}
                      aria-label={`Delete ${car.name}`}
                      className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:border-[#D91E2A] cursor-pointer"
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

      <PaginationBar
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        currentPage={safePage}
        onPageChange={setPage}
        isDragging={Boolean(draggingId)}
        onDropOnPage={handleDropOnPage}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Vehicle"
        itemName={deleteTarget?.name}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export function ProductsListView({ mode }: { mode: "parts" | "accessories" }) {
  const { db, persistDb, notify } = useAdminDb();
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AdminPart | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  if (!db) return null;

  const isAccessory = mode === "accessories";
  const items = isAccessory ? db.accessories : db.parts;
  const basePath = isAccessory ? "/accessories" : "/parts";
  const filtered = items.filter((p) =>
    `${p.name} ${p.sku} ${p.brand} ${p.category}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  const safePage = Math.min(page, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const featuredCount = items.filter((i) => i.featured).length;

  const toggleFeatured = (item: AdminPart) => {
    if (!item.featured && featuredCount >= 6) {
      notify(`Maximum 6 featured ${isAccessory ? "accessories" : "car parts"} allowed on Homepage.`);
      return;
    }
    const nextList = items.map((x) => (x.id === item.id ? { ...x, featured: !x.featured } : x));
    persistDb(
      isAccessory ? { ...db, accessories: nextList } : { ...db, parts: nextList },
      item.featured ? `Removed "${item.name}" from Homepage.` : `Marked "${item.name}" Featured.`
    );
  };

  const handleReorder = (targetId: string) => {
    if (!draggingId) return;
    const nextList = reorderByIds(items, draggingId, targetId);
    setDraggingId(null);
    setDragOverId(null);
    if (nextList) {
      persistDb(
        isAccessory ? { ...db, accessories: nextList } : { ...db, parts: nextList },
        "Display order updated."
      );
    }
  };

  const handleDropOnPage = (targetPage: number) => {
    if (!draggingId) return;
    const nextList = moveToPageEdge(items, draggingId, targetPage, PAGE_SIZE);
    setDraggingId(null);
    setDragOverId(null);
    if (nextList) {
      persistDb(
        isAccessory ? { ...db, accessories: nextList } : { ...db, parts: nextList },
        `Moved item to page ${targetPage}.`
      );
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const imgs = deleteTarget.images?.length
      ? deleteTarget.images
      : deleteTarget.image
        ? [deleteTarget.image]
        : [];
    const nextList = items.filter((x) => x.id !== deleteTarget.id);
    const ok = await persistDb(
      isAccessory ? { ...db, accessories: nextList } : { ...db, parts: nextList },
      `Deleted "${deleteTarget.name}".`
    );
    if (ok) await deleteUploadedMedia(imgs);
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${isAccessory ? "accessories" : "car parts"}...`}
            className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`${basePath}/categories`}
            className="h-10 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <FolderTree className="w-3.5 h-3.5 text-[#0054A6]" />
            Categories
          </Link>
          <Link
            href={`${basePath}/brands`}
            className="h-10 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-[#0054A6]" />
            Brands
          </Link>
          <span className="text-xs font-bold text-slate-500 px-1">Featured: {featuredCount}/6</span>
          <Link
            href={`${basePath}/new`}
            className="h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add {isAccessory ? "Accessory" : "Part"}
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 pl-3 pr-1 w-8" aria-label="Reorder" />
              <th className="py-3 px-4">Item</th>
              <th className="py-3 px-4">Category / Brand</th>
              <th className="py-3 px-4">Price &amp; Discount</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4">Homepage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {paged.map((item) => {
              const thumb = item.thumbnail || item.image || item.images?.[0] || "/images/wm-icon.png";
              const isDragging = draggingId === item.id;
              const isDragOver = dragOverId === item.id && draggingId !== item.id;
              return (
                <tr
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggingId(item.id)}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverId(null);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverId(item.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleReorder(item.id);
                  }}
                  className={`hover:bg-[#F5F7FA] transition-colors ${
                    isDragging ? "opacity-45 bg-blue-50/40" : ""
                  } ${isDragOver ? "ring-2 ring-inset ring-[#0054A6] bg-blue-50/60" : ""}`}
                >
                  <td className="py-3 pl-3 pr-1 text-slate-400 cursor-grab active:cursor-grabbing" title="Drag to reorder">
                    <GripVertical className="w-4 h-4" aria-hidden="true" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-10 rounded-[4px] overflow-hidden border border-[#DCE3EC] shrink-0">
                        <Image src={thumb} alt={item.name} fill sizes="48px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#062A53] truncate max-w-xs">{item.name}</p>
                        <p className="text-xs text-slate-500 font-mono">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-bold text-[#062A53] block">{item.category}</span>
                    <span className="text-slate-500">{item.brand}</span>
                  </td>
                  <td className="py-3 px-4 tabular-nums">
                    <span className="font-bold text-[#D91E2A]">৳{item.price.toFixed(2)}</span>
                    {item.mrp > item.price && (
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[11px] text-slate-400 line-through">৳{item.mrp}</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] bg-red-50 text-[#D91E2A]">
                          {item.discountType === "fixed"
                            ? `-৳${item.discountValue}`
                            : `-${item.discountPercent}%`}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-[4px] font-bold ${
                        item.inStock ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-[#D91E2A]"
                      }`}
                    >
                      {item.inStock ? "In Stock" : "Out"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(item)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[11px] font-bold cursor-pointer border ${
                        item.featured
                          ? "bg-amber-50 border-amber-300 text-amber-700"
                          : "bg-white border-[#DCE3EC] text-slate-500 hover:border-[#0054A6]"
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${item.featured ? "fill-amber-400 text-amber-500" : ""}`} />
                      {item.featured ? "Featured" : "Standard"}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Link
                      href={`${basePath}/${item.id}/edit`}
                      aria-label={`Edit ${item.name}`}
                      className="inline-flex items-center p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.name}`}
                      className="p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#D91E2A] hover:border-[#D91E2A] cursor-pointer"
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

      <PaginationBar
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        currentPage={safePage}
        onPageChange={setPage}
        isDragging={Boolean(draggingId)}
        onDropOnPage={handleDropOnPage}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title={`Delete ${isAccessory ? "Accessory" : "Car Part"}`}
        itemName={deleteTarget?.name}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
