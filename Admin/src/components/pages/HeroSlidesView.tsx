"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Pencil, Plus, Trash2, UploadCloud } from "lucide-react";
import type { HeroSlide } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";
import { BrandsView } from "./BrandsView";

export function HeroSlidesView() {
  const { db, persistDb } = useAdminDb();
  const [editing, setEditing] = useState<HeroSlide | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<HeroSlide | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Inline create form (matching left upload card design)
  const [newImage, setNewImage] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newOrder, setNewOrder] = useState<number>(1);
  const [newActive, setNewActive] = useState(true);
  const [adding, setAdding] = useState(false);

  if (!db) return null;

  const sortedSlides = [...db.heroSlides].sort((a, b) => (a.order || 0) - (b.order || 0));
  const nextDefaultOrder = sortedSlides.length + 1;

  const handleAddSlide = async (e: FormEvent) => {
    e.preventDefault();
    if (!newImage) return;
    setAdding(true);
    const slide: HeroSlide = {
      id: `slide-${Date.now()}`,
      image: newImage,
      title: newTitle.trim(),
      order: Number(newOrder) || nextDefaultOrder,
      active: newActive,
    };
    const ok = await persistDb(
      { ...db, heroSlides: [...db.heroSlides, slide] },
      "New hero banner uploaded."
    );
    setAdding(false);
    if (ok) {
      setNewImage("");
      setNewTitle("");
      setNewOrder(sortedSlides.length + 2);
      setNewActive(true);
    }
  };

  const confirmDeleteSlide = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const ok = await persistDb(
      { ...db, heroSlides: db.heroSlides.filter((s) => s.id !== deleteTarget.id) },
      "Hero banner removed."
    );
    if (ok) await deleteUploadedMedia(deleteTarget.image);
    setDeleting(false);
    setDeleteTarget(null);
  };

  const handleMove = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sortedSlides.length) return;
    const copy = [...sortedSlides];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reordered = copy.map((s, i) => ({ ...s, order: i + 1 }));
    persistDb({ ...db, heroSlides: reordered }, "Banner display order updated.");
  };

  return (
    <div className="space-y-8 w-full">
      {/* Top 2-Column Hero Banner Manager */}
      <div className="space-y-4">
        <p className="text-xs text-slate-500">
          Manage homepage hero slide images (recommended <strong className="text-[#062A53]">1920 × 600 px / 16:5 Wide Ratio</strong>) and display order on the homepage.
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Card: Upload New Hero Banner */}
          <form
            onSubmit={handleAddSlide}
            className="xl:col-span-5 bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4"
          >
            <h2 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] flex items-center gap-2 border-b border-[#DCE3EC] pb-3">
              <UploadCloud className="w-4 h-4 text-[#0054A6]" />
              <span>Upload New Hero Banner</span>
            </h2>

            <SingleImageUploader
              label="Banner Image (1920 × 600 px) *"
              helperText="16:5 Wide Ratio"
              folder="hero-slides"
              maxWidth={1920}
              aspectClass="aspect-[16/5]"
              value={newImage}
              onChange={setNewImage}
            />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
              <div className="sm:col-span-8">
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  Slide Title (Optional)
                </label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Wajiah Motors Showroom"
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={newOrder || nextDefaultOrder}
                  onChange={(e) => setNewOrder(Number(e.target.value) || 1)}
                  className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-[#062A53] cursor-pointer">
              <input
                type="checkbox"
                checked={newActive}
                onChange={(e) => setNewActive(e.target.checked)}
                className="w-4 h-4 accent-[#0054A6]"
              />
              Active (show this slide in the homepage carousel)
            </label>

            <button
              type="submit"
              disabled={!newImage || adding}
              className="w-full h-10 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{adding ? "Adding Slide..." : "Add Hero Slide"}</span>
            </button>
          </form>

          {/* Right Card: Configured Slides List */}
          <div className="xl:col-span-7 bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-4">
            <h2 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#062A53] flex items-center gap-2 border-b border-[#DCE3EC] pb-3">
              <ImagePlus className="w-4 h-4 text-[#0054A6]" />
              <span>Configured Slides ({sortedSlides.length})</span>
            </h2>

            {sortedSlides.length === 0 ? (
              <div className="rounded-[4px] border border-dashed border-[#DCE3EC] bg-[#F5F7FA] p-10 text-center text-xs text-slate-500">
                No homepage hero banners uploaded yet. Upload your first banner on the left.
              </div>
            ) : (
              <div className="space-y-3">
                {sortedSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="p-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/60 hover:bg-[#F5F7FA] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-28 h-12 rounded-[4px] overflow-hidden border border-[#DCE3EC] bg-white shrink-0">
                        <Image
                          src={slide.image}
                          alt={slide.title || `Slide #${slide.order}`}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-heading text-sm font-extrabold text-[#062A53]">
                            Slide #{slide.order}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-[4px] bg-white border border-[#DCE3EC] text-[10px] font-bold text-slate-500">
                            Order: #{slide.order}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 truncate">
                          {slide.title || "Homepage Hero Slider"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMove(idx, -1)}
                        title="Move Up"
                        className="h-8 px-2 rounded-[4px] border border-[#DCE3EC] bg-white text-slate-600 hover:border-[#0054A6] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === sortedSlides.length - 1}
                        onClick={() => handleMove(idx, 1)}
                        title="Move Down"
                        className="h-8 px-2 rounded-[4px] border border-[#DCE3EC] bg-white text-slate-600 hover:border-[#0054A6] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          persistDb(
                            {
                              ...db,
                              heroSlides: db.heroSlides.map((s) =>
                                s.id === slide.id ? { ...s, active: !s.active } : s
                              ),
                            },
                            "Banner visibility updated."
                          )
                        }
                        className={`h-8 px-2.5 rounded-[4px] text-[11px] font-bold border cursor-pointer ${
                          slide.active
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : "bg-slate-100 border-[#DCE3EC] text-slate-600"
                        }`}
                      >
                        {slide.active ? "Active" : "Paused"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(slide)}
                        aria-label={`Edit Slide #${slide.order}`}
                        className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(slide)}
                        aria-label={`Delete Slide #${slide.order}`}
                        className="h-8 px-2.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Merged Homepage Popular Brands Management */}
      <BrandsView mode="homepage" />

      {editing && (
        <SlideEditModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={async (updated) => {
            const ok = await persistDb(
              { ...db, heroSlides: db.heroSlides.map((s) => (s.id === updated.id ? updated : s)) },
              "Hero banner updated."
            );
            if (ok) setEditing(null);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Hero Banner"
        itemName={deleteTarget ? `Slide #${deleteTarget.order}` : undefined}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDeleteSlide}
      />
    </div>
  );
}

function SlideEditModal({
  initial,
  onSave,
  onClose,
}: {
  initial: HeroSlide;
  onSave: (slide: HeroSlide) => Promise<void>;
  onClose: () => void;
}) {
  const [image, setImage] = useState(initial.image);
  const [title, setTitle] = useState(initial.title || "");
  const [order, setOrder] = useState(initial.order || 1);
  const [active, setActive] = useState(initial.active);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return;
    await onSave({
      ...initial,
      image,
      title: title.trim(),
      order: Number(order) || 1,
      active,
    });
  };

  return (
    <ModalWrapper title={`Edit Slide #${initial.order}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <SingleImageUploader
          label="Banner Image *"
          helperText="1920 × 600 px (16:5 Ratio)"
          folder="hero-slides"
          maxWidth={1920}
          aspectClass="aspect-[16/5]"
          value={image}
          onChange={setImage}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Slide Title (Optional)</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Display Order</label>
            <input
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value) || 1)}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} className="w-4 h-4 accent-[#0054A6]" />
          Active (Visible on Homepage)
        </label>
        <div className="flex justify-end gap-2 pt-2 border-t border-[#DCE3EC]">
          <button type="button" onClick={onClose} className="h-10 px-4 rounded-[4px] border border-[#DCE3EC] font-bold text-slate-600 cursor-pointer">
            Cancel
          </button>
          <button type="submit" disabled={!image} className="h-10 px-5 rounded-[4px] bg-[#0054A6] disabled:opacity-50 text-white font-heading font-bold uppercase cursor-pointer">
            Save Banner
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
