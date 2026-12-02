"use client";

import { FormEvent, useState } from "react";
import { Pencil, Plus, Star, Trash2, User } from "lucide-react";
import type { AdminTestimonial } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";

export function TestimonialsView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminTestimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminTestimonial | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    await persistDb(
      { ...db, testimonials: db.testimonials.filter((x) => x.id !== deleteTarget.id) },
      "Testimonial deleted."
    );
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Customer Reviews (গ্রাহক রিভিউ)
          </h2>
          <p className="text-xs text-slate-500">
            Manage ratings, service names, client testimonials, and customer details displayed in Homepage &ldquo;গ্রাহক রিভিউ&rdquo;.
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
          Add Testimonial
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {db.testimonials.map((t) => (
          <div
            key={t.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: Math.max(1, Math.min(5, t.rating)) }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="px-2 py-0.5 rounded-[4px] bg-white border border-[#DCE3EC] text-[10px] font-bold text-[#0054A6]">
                  {t.serviceType}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            </div>

            <div className="pt-3 border-t border-[#DCE3EC] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[#062A53] truncate">{t.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {t.role} {t.vehicle ? `• ${t.vehicle}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(t);
                    setModalOpen(true);
                  }}
                  aria-label={`Edit ${t.name}`}
                  className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(t)}
                  aria-label={`Delete ${t.name}`}
                  className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <TestimonialModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.testimonials.some((x) => x.id === saved.id);
            const nextList = exists
              ? db.testimonials.map((x) => (x.id === saved.id ? saved : x))
              : [saved, ...db.testimonials];
            await persistDb(
              { ...db, testimonials: nextList },
              exists ? "Testimonial updated." : "Testimonial added."
            );
            setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        itemName={deleteTarget?.name}
        description="This customer review will be permanently removed."
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function TestimonialModal({
  initial,
  onSave,
  onClose,
}: {
  initial: AdminTestimonial | null;
  onSave: (t: AdminTestimonial) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [role, setRole] = useState(initial?.role || "গাড়ির ক্রেতা");
  const [vehicle, setVehicle] = useState(initial?.vehicle || "");
  const [serviceType, setServiceType] = useState(initial?.serviceType || "সার্ভিস কম্বো");
  const [rating, setRating] = useState(initial?.rating || 5);
  const [quote, setQuote] = useState(initial?.quote || "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `test-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      vehicle: vehicle.trim(),
      serviceType: serviceType.trim(),
      rating: Number(rating),
      quote: quote.trim(),
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Testimonial" : "Add Customer Review"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Client Name *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="মাহমুদুল হাসান"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Service Name *</label>
            <input
              required
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              placeholder="সার্ভিস কম্বো / গাড়ি বিক্রয়"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Client Label / Role</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="পার্টস ও সার্ভিস গ্রাহক"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Vehicle Model</label>
            <input
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="2024 Toyota RAV4 Hybrid"
              className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Star Rating (1–5)</label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`px-3 py-1.5 rounded-[4px] border font-bold inline-flex items-center gap-1 cursor-pointer ${
                  rating >= star
                    ? "bg-amber-50 border-amber-300 text-amber-600"
                    : "bg-white border-[#DCE3EC] text-slate-400"
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${rating >= star ? "fill-amber-400" : ""}`} />
                <span>{star}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Testimonial Content *</label>
          <textarea
            required
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="গ্রাহকের অভিজ্ঞতা লিখুন..."
            className="w-full p-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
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
            className="h-10 px-5 rounded-[4px] bg-[#0054A6] text-white font-heading font-bold uppercase tracking-wider cursor-pointer"
          >
            {initial ? "Save Review" : "Add Review"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
