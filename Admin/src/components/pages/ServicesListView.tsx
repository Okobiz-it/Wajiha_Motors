"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FolderTree, GripVertical, Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import type { AdminService } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { moveToPageEdge, reorderByIds } from "@/lib/reorder";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { deleteUploadedMedia } from "../ui/ImageUploader";
import { PaginationBar } from "../ui/PaginationBar";

const PAGE_SIZE = 10;

export function ServicesListView() {
  const { db, persistDb, notify } = useAdminDb();
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AdminService | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  if (!db) return null;

  const filtered = db.services.filter((s) =>
    `${s.name} ${s.category} ${s.subtitle}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  const safePage = Math.min(page, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const featuredCount = db.services.filter((s) => s.featured).length;

  const toggleFeatured = (srv: AdminService) => {
    if (!srv.featured && featuredCount >= 3) {
      notify("Maximum 3 featured auto services allowed on Homepage.");
      return;
    }
    persistDb(
      {
        ...db,
        services: db.services.map((s) => (s.id === srv.id ? { ...s, featured: !s.featured } : s)),
      },
      srv.featured ? `Removed "${srv.name}" from Homepage.` : `Marked "${srv.name}" Featured.`
    );
  };

  const handleReorder = (targetId: string) => {
    if (!draggingId) return;
    const next = reorderByIds(db.services, draggingId, targetId);
    setDraggingId(null);
    setDragOverId(null);
    if (next) persistDb({ ...db, services: next }, "Service display order updated.");
  };

  const handleDropOnPage = (targetPage: number) => {
    if (!draggingId) return;
    const next = moveToPageEdge(db.services, draggingId, targetPage, PAGE_SIZE);
    setDraggingId(null);
    setDragOverId(null);
    if (next) persistDb({ ...db, services: next }, `Moved service to page ${targetPage}.`);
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
      { ...db, services: db.services.filter((s) => s.id !== deleteTarget.id) },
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
            placeholder="Search auto services by title or category..."
            className="w-full h-10 pl-9 pr-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/services/categories"
            className="h-10 px-3.5 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] hover:border-[#0054A6] text-[#062A53] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <FolderTree className="w-3.5 h-3.5 text-[#0054A6]" />
            Categories
          </Link>
          <span className="text-xs font-bold text-slate-500 px-1">Homepage Combos: {featuredCount}/3</span>
          <Link
            href="/services/new"
            className="h-10 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Service
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border border-[#DCE3EC] rounded-[4px]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#062A53] text-white text-xs uppercase">
            <tr>
              <th className="py-3 pl-3 pr-1 w-8" aria-label="Reorder" />
              <th className="py-3 px-4">Service Package</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Duration</th>
              <th className="py-3 px-4">Homepage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3EC]">
            {paged.map((srv) => {
              const thumb = srv.thumbnail || srv.image || srv.images?.[0] || "/images/wm-icon.png";
              const isDragging = draggingId === srv.id;
              const isDragOver = dragOverId === srv.id && draggingId !== srv.id;
              return (
                <tr
                  key={srv.id}
                  draggable
                  onDragStart={() => setDraggingId(srv.id)}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverId(null);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverId(srv.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleReorder(srv.id);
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
                        <Image src={thumb} alt={srv.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#062A53] truncate max-w-xs">{srv.name}</p>
                        <p className="text-xs text-slate-500 truncate max-w-xs">
                          {srv.subtitle || `/${srv.slug}`}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-bold text-[#062A53]">{srv.category}</span>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-bold text-[#062A53]">{srv.duration}</span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(srv)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[11px] font-bold cursor-pointer border ${
                        srv.featured
                          ? "bg-amber-50 border-amber-300 text-amber-700"
                          : "bg-white border-[#DCE3EC] text-slate-500 hover:border-[#0054A6]"
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${srv.featured ? "fill-amber-400 text-amber-500" : ""}`} />
                      {srv.featured ? "Featured" : "Standard"}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Link
                      href={`/services/${srv.id}/edit`}
                      aria-label={`Edit ${srv.name}`}
                      className="inline-flex items-center p-1.5 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(srv)}
                      aria-label={`Delete ${srv.name}`}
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
        title="Delete Auto Service"
        itemName={deleteTarget?.name}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
