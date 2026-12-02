"use client";

import { AlertTriangle, Trash2, X } from "lucide-react";

interface ConfirmDeleteModalProps {
  open: boolean;
  title?: string;
  itemName?: string;
  description?: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
}

export function ConfirmDeleteModal({
  open,
  title = "Confirm Deletion",
  itemName,
  description = "This action cannot be undone. Any associated uploaded images will also be permanently removed from Cloudinary.",
  loading = false,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#062A53]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => !loading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-[4px] border border-[#DCE3EC] shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-4 bg-[#062A53] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#D91E2A]" />
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide">
              {title}
            </h3>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1 rounded-[4px] text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-sm text-[#062A53] font-semibold">
            Are you sure you want to delete{" "}
            {itemName ? (
              <span className="font-extrabold text-[#D91E2A]">&ldquo;{itemName}&rdquo;</span>
            ) : (
              "this item"
            )}
            ?
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
        </div>

        <div className="px-5 py-3.5 bg-[#F5F7FA] border-t border-[#DCE3EC] flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="h-9 px-4 rounded-[4px] border border-[#DCE3EC] bg-white hover:border-[#0054A6] text-xs font-bold text-[#062A53] cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="h-9 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-wide inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{loading ? "Deleting..." : "Yes, Delete"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
