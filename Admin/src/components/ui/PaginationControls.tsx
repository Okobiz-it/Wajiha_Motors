"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  page: number;
  totalItems: number;
  pageSize?: number;
  onPageChange: (nextPage: number) => void;
}

/**
 * Clean pagination bar capped at 10 items per page across Admin catalog tables.
 */
export function PaginationControls({
  page,
  totalItems,
  pageSize = 10,
  onPageChange,
}: PaginationControlsProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) return null;

  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(totalItems, safePage * pageSize);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE3EC] text-xs">
      <p className="text-slate-500 font-medium tabular-nums">
        Showing <span className="font-bold text-[#062A53]">{startIdx}&ndash;{endIdx}</span> of{" "}
        <span className="font-bold text-[#062A53]">{totalItems}</span> items
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] disabled:opacity-40 hover:border-[#0054A6] inline-flex items-center gap-1 font-bold cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Prev</span>
        </button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-[4px] text-xs font-bold tabular-nums cursor-pointer transition-colors ${
              p === safePage
                ? "bg-[#0054A6] text-white"
                : "bg-white border border-[#DCE3EC] text-[#062A53] hover:border-[#0054A6]"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-[#062A53] disabled:opacity-40 hover:border-[#0054A6] inline-flex items-center gap-1 font-bold cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
