"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { Pencil, Plus, Trash2, User } from "lucide-react";
import type { AdminEngineer } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";
import { deleteUploadedMedia, SingleImageUploader } from "../ui/ImageUploader";

export function EngineersView() {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminEngineer | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminEngineer | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const ok = await persistDb(
      { ...db, engineers: db.engineers.filter((x) => x.id !== deleteTarget.id) },
      `Removed "${deleteTarget.name}".`
    );
    if (ok && deleteTarget.image) {
      await deleteUploadedMedia(deleteTarget.image);
    }
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Lead Engineers (আমাদের প্রধান টেকনিশিয়ানগণ)
          </h2>
          <p className="text-xs text-slate-500">
            Manage engineer names and designations shown on the About page.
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
          Add Engineer
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {db.engineers.map((eng) => (
          <div
            key={eng.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              {eng.image ? (
                <div className="relative w-12 h-12 rounded-[4px] overflow-hidden border border-[#DCE3EC] bg-white">
                  <Image src={eng.image} alt={eng.name} fill sizes="48px" className="object-cover object-top" />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-[4px] bg-[#0054A6] text-white flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
              )}
              <div>
                <p className="font-heading text-base font-extrabold text-[#062A53]">
                  {eng.name}
                </p>
                <p className="text-xs font-bold text-[#D91E2A] mt-0.5">{eng.designation}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[#DCE3EC]">
              <button
                type="button"
                onClick={() => {
                  setEditing(eng);
                  setModalOpen(true);
                }}
                aria-label={`Edit ${eng.name}`}
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(eng)}
                aria-label={`Delete ${eng.name}`}
                className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <EngineerModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const exists = db.engineers.some((x) => x.id === saved.id);
            const nextList = exists
              ? db.engineers.map((x) => (x.id === saved.id ? saved : x))
              : [...db.engineers, saved];
            await persistDb(
              { ...db, engineers: nextList },
              exists ? `Updated "${saved.name}".` : `Added "${saved.name}".`
            );
            setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Lead Engineer"
        itemName={deleteTarget?.name}
        description="This engineer profile will be permanently removed."
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function EngineerModal({
  initial,
  onSave,
  onClose,
}: {
  initial: AdminEngineer | null;
  onSave: (e: AdminEngineer) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [designation, setDesignation] = useState(initial?.designation || "");
  const [image, setImage] = useState(initial?.image || "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id || `eng-${Date.now()}`,
      name: name.trim(),
      designation: designation.trim(),
      image: image.trim(),
      active: initial?.active ?? true,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Engineer" : "Add Engineer"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Full Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Md. Abu Bakkar Siddique"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Designation *</label>
          <input
            required
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Head Mechanic Engine"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <SingleImageUploader
          label="Profile Photo (Optional)"
          folder="engineers"
          value={image}
          onChange={setImage}
          maxWidth={600}
        />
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
            {initial ? "Save Changes" : "Add Engineer"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
