"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminGalleryItem } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";

export function GalleryAdminView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminGalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminGalleryItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const sorted = [...(db.gallery || [])].sort((a, b) => (a.order || 0) - (b.order || 0));

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const ok = await persistDb(
      { ...db, gallery: db.gallery.filter((x) => x.id !== deleteTarget.id) },
      `Gallery item "${deleteTarget.title}" deleted.`
    );
    if (ok && deleteTarget.image) {
      await deleteUploadedMedia(deleteTarget.image);
    }
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Photo Gallery Management
          </h2>
          <p className="text-xs text-slate-500">
            Upload showroom, service bay &amp; delivery photos with title and full description for Client /gallery.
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
          Add Gallery Photo
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-[4px] border border-dashed border-[#DCE3EC] bg-[#F5F7FA] p-12 text-center space-y-3">
          <ImagePlus className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-[#062A53]">No gallery photos yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((item) => (
            <div
              key={item.id}
              className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-100 border-b border-[#DCE3EC]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                      item.active !== false
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-600 text-white"
                    }`}
                  >
                    {item.active !== false ? `#${item.order} Active` : "Hidden"}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-heading text-sm font-extrabold text-[#062A53] truncate" title={item.title}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 truncate" title={item.description || "No description provided."}>
                    {item.description || "No description provided."}
                  </p>
                </div>
              </div>
              <div className="px-4 py-2.5 bg-white border-t border-[#DCE3EC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(item);
                    setModalOpen(true);
                  }}
                  className="h-8 px-3 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-[#062A53] hover:border-[#0054A6] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="h-8 px-2.5 rounded-[4px] border border-red-200 text-xs font-bold text-[#D91E2A] hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <GalleryModal
          initial={editing}
          nextOrder={sorted.length + 1}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.gallery.some((x) => x.id === saved.id);
            const nextList = exists
              ? db.gallery.map((x) => (x.id === saved.id ? saved : x))
              : [...db.gallery, saved];
            const ok = await persistDb(
              { ...db, gallery: nextList },
              exists ? "Gallery photo updated." : "Gallery photo added."
            );
            if (ok) setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Photo"
        itemName={deleteTarget?.title}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function GalleryModal({
  initial,
  nextOrder,
  onSave,
  onClose,
}: {
  initial: AdminGalleryItem | null;
  nextOrder: number;
  onSave: (item: AdminGalleryItem) => void | Promise<void>;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [image, setImage] = useState(initial?.image || "");
  const [order, setOrder] = useState(initial?.order || nextOrder);
  const [active, setActive] = useState(initial?.active ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !image) return;
    onSave({
      id: initial?.id || `gal-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      image,
      order: Number(order) || 1,
      active,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Gallery Photo" : "Add Gallery Photo"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <SingleImageUploader
          label="Gallery Image *"
          helperText="Recommended 16:10 or 4:3 Landscape (Compressed via Sharp)"
          folder="gallery"
          maxWidth={1400}
          aspectClass="aspect-[16/10]"
          value={image}
          onChange={setImage}
        />

        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Title *</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ওয়াজিহা মোটরস আধুনিক শোরুম..."
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>

        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">
            Description (Displayed on Expanded Lightbox Right Panel)
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a clear description for visitors expanding this photo..."
            className="w-full p-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 items-center">
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Display Order</label>
            <input
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <label className="flex items-center gap-2 font-bold text-[#062A53] mt-5 cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="w-4 h-4 accent-[#0054A6]"
            />
            Visible on /gallery
          </label>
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
            disabled={!image || !title.trim()}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] disabled:opacity-50 text-white font-heading font-bold uppercase tracking-wider cursor-pointer"
          >
            {initial ? "Save Photo" : "Add Photo"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
