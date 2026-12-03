"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";
import type { AdminBodyType } from "@/types/admin";
import { useAdminDb } from "@/context/AdminDbContext";
import { ConfirmDeleteModal } from "../modals/ConfirmDeleteModal";
import { ModalWrapper } from "../modals/ModalWrapper";

export function BodyTypesView({
  backHref = "/cars",
  backLabel = "Back to Vehicles (Cars)",
}: {
  backHref?: string;
  backLabel?: string;
}) {
  const { db, persistDb } = useAdminDb();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBodyType | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBodyType | null>(null);
  const [deleting, setDeleting] = useState(false);

  if (!db) return null;

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    await persistDb(
      { ...db, bodyTypes: db.bodyTypes.filter((x) => x.id !== deleteTarget.id) },
      `Body type "${deleteTarget.name}" deleted.`
    );
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <div className="bg-white rounded-[4px] border border-[#DCE3EC] p-6 space-y-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0054A6] hover:text-[#D91E2A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backLabel}</span>
          </Link>
          <h2 className="font-heading text-xl font-extrabold uppercase text-[#062A53]">
            Vehicle Body Types
          </h2>
          <p className="text-xs text-slate-500">
            Create, edit, or delete vehicle body styles (SUV, Sedan, Hatchback, Truck, Coupe, etc.).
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
          Add Body Type
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {db.bodyTypes.map((bt) => (
          <div
            key={bt.id}
            className="p-4 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-heading text-base font-extrabold text-[#062A53]">{bt.name}</p>
              <span
                className={`inline-block mt-1 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                  bt.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                }`}
              >
                {bt.active ? "Active" : "Hidden"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setEditing(bt);
                  setModalOpen(true);
                }}
                aria-label={`Edit ${bt.name}`}
                className="p-1.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(bt)}
                aria-label={`Delete ${bt.name}`}
                className="p-1.5 rounded-[4px] border border-red-200 bg-white text-[#D91E2A] hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <BodyTypeModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (saved) => {
            const prev = db.bodyTypes.find((b) => b.id === saved.id);
            const exists = Boolean(prev);
            const nextBodyTypes = exists
              ? db.bodyTypes.map((b) => (b.id === saved.id ? saved : b))
              : [...db.bodyTypes, saved];
            const nextCars =
              prev && prev.name !== saved.name
                ? db.cars.map((c) =>
                    c.vehicleType.toLowerCase() === prev.name.toLowerCase()
                      ? { ...c, vehicleType: saved.name }
                      : c
                  )
                : db.cars;
            await persistDb(
              { ...db, bodyTypes: nextBodyTypes, cars: nextCars },
              exists ? `Body type "${saved.name}" updated.` : `Body type "${saved.name}" created.`
            );
            setModalOpen(false);
          }}
        />
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Body Type"
        itemName={deleteTarget?.name}
        description="This action cannot be undone."
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function BodyTypeModal({
  initial,
  onSave,
  onClose,
}: {
  initial: AdminBodyType | null;
  onSave: (b: AdminBodyType) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name || "");
  const [active, setActive] = useState(initial?.active ?? true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: initial?.id || `bt-${Date.now()}`,
      name: name.trim(),
      active,
    });
  };

  return (
    <ModalWrapper title={initial ? "Edit Body Type" : "Add Body Type"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold uppercase text-slate-500 mb-1">Body Type Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. SUV / Sedan / Crossover"
            className="w-full h-10 px-3 rounded-[4px] border border-[#DCE3EC] text-sm"
          />
        </div>
        <label className="flex items-center gap-2 font-bold text-[#062A53] cursor-pointer">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4 accent-[#0054A6]"
          />
          Active &amp; Selectable
        </label>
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
            {initial ? "Save" : "Create"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
