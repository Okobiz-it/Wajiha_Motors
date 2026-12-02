"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowDown, ArrowUp, CheckCircle2, ImagePlus, PauseCircle, Pencil, Plus, Trash2 } from "lucide-react";
import type { HeroSlide } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";
import { BrandsView } from "./BrandsView";

export function HeroSlidesView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<HeroSlide | null>(null);

  if (!db) return null;

  const sortedSlides = [...db.heroSlides].sort((a, b) => (a.order || 0) - (b.order || 0));

  const handleDeleteSlide = async (slide: HeroSlide) => {
    await persistDb(
      { ...db, heroSlides: db.heroSlides.filter((s) => s.id !== slide.id) },
      "Hero banner removed."
    );
    await deleteUploadedMedia(slide.image);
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
    <div className="space-y-8 max-w-6xl">
      <div className="space-y-5">
      {/* Header Bar */}
      <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Homepage Hero Banners
          </h2>
          <p className="text-xs text-slate-500">
            Full-width homepage carousel images. Recommended dimensions:{" "}
            <strong className="text-[#062A53]">1920 × 600 px (16:5 Wide Ratio)</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="h-10 px-4 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Banner</span>
        </button>
      </div>

      {/* Full-Width Stacked Hero Banner Cards */}
      {sortedSlides.length === 0 ? (
        <div className="bg-white rounded-[4px] border border-dashed border-[#DCE3EC] p-12 text-center space-y-3">
          <ImagePlus className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-[#062A53]">No homepage hero banners uploaded yet.</p>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="h-9 px-4 rounded-[4px] bg-[#0054A6] text-white text-xs font-bold uppercase cursor-pointer"
          >
            + Upload First Banner
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-white rounded-[4px] border border-[#DCE3EC] overflow-hidden shadow-2xs"
            >
              {/* Wide 16:5 Preview Container */}
              <div className="relative aspect-[16/5] w-full bg-[#F5F7FA] border-b border-[#DCE3EC]">
                <Image
                  src={slide.image}
                  alt={`Homepage Banner #${slide.order}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-[4px] bg-[#062A53]/90 text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                    Slide #{slide.order}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[11px] font-bold uppercase shadow-xs ${
                      slide.active
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-700/85 text-white"
                    }`}
                  >
                    {slide.active ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </>
                    ) : (
                      <>
                        <PauseCircle className="w-3 h-3" /> Paused
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Clean Footer Control Strip */}
              <div className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div className="text-xs text-slate-500">
                  <span className="font-bold text-[#062A53]">16:5 Wide Banner</span>{" "}
                  <span className="mx-1.5 text-slate-300">•</span>
                  <span className="font-mono text-[11px] truncate max-w-xs inline-block align-bottom">
                    {slide.id}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    title="Move Up"
                    className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] text-slate-600 hover:border-[#0054A6] disabled:opacity-40 inline-flex items-center cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sortedSlides.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    title="Move Down"
                    className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] text-slate-600 hover:border-[#0054A6] disabled:opacity-40 inline-flex items-center cursor-pointer disabled:cursor-not-allowed"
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
                    className={`h-8 px-3 rounded-[4px] text-xs font-bold border cursor-pointer ${
                      slide.active
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-slate-50 border-[#DCE3EC] text-slate-600"
                    }`}
                  >
                    {slide.active ? "Hide Banner" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(slide);
                      setModalOpen(true);
                    }}
                    className="h-8 px-3 rounded-[4px] border border-[#DCE3EC] text-xs font-bold text-[#062A53] hover:border-[#0054A6] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSlide(slide)}
                    className="h-8 px-3 rounded-[4px] border border-red-200 text-xs font-bold text-[#D91E2A] hover:bg-red-50 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <SlideFormModal
          initial={editing}
          nextOrder={sortedSlides.length + 1}
          onClose={() => setModalOpen(false)}
          onSave={async (slide) => {
            const exists = db.heroSlides.some((s) => s.id === slide.id);
            const nextSlides = exists
              ? db.heroSlides.map((s) => (s.id === slide.id ? slide : s))
              : [...db.heroSlides, slide];
            const ok = await persistDb(
              { ...db, heroSlides: nextSlides },
              exists ? "Hero banner updated." : "New hero banner uploaded."
            );
            if (ok) setModalOpen(false);
          }}
        />
      )}
      </div>

      {/* Merged Homepage Popular Brands Management */}
      <BrandsView mode="homepage" />
    </div>
  );
}

function SlideFormModal({
  initial,
  nextOrder,
  onSave,
  onClose,
}: {
  initial: HeroSlide | null;
  nextOrder: number;
  onSave: (s: HeroSlide) => void;
  onClose: () => void;
}) {
  const [image, setImage] = useState(initial?.image || "");
  const [order, setOrder] = useState(initial?.order || nextOrder);
  const [active, setActive] = useState(initial?.active ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!image) return;
    onSave({
      id: initial?.id || `slide-${Date.now()}`,
      image,
      order: Number(order),
      active,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Hero Banner" : "Upload Hero Banner"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="p-3 rounded-[4px] bg-blue-50 border border-blue-200 text-[#062A53]">
          <p className="font-bold">Recommended Aspect Ratio: 16:5 (1920 × 600 px)</p>
          <p className="text-[11px] text-slate-600 mt-0.5">
            Automatically optimized to crisp WebP via Sharp and stored on Cloudinary.
          </p>
        </div>

        <SingleImageUploader
          label="Homepage Hero Banner Image *"
          helperText="Wide banner 1920 × 600 px (16:5)"
          folder="hero"
          maxWidth={1920}
          aspectClass="aspect-[16/5]"
          value={image}
          onChange={setImage}
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Display Order</label>
            <input
              type="number"
              min={1}
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC]"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 accent-[#0054A6]"
              />
              Active on Homepage
            </label>
          </div>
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
            disabled={!image}
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] disabled:opacity-50 text-white font-heading font-bold uppercase tracking-wider cursor-pointer"
          >
            {initial ? "Save Banner" : "Add Banner"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
