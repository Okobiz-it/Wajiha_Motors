"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  totalItems: number;
  pageSize?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  isDragging?: boolean;
  onDropOnPage?: (targetPage: number) => void;
}

export function PaginationBar({
  totalItems,
  pageSize = 10,
  currentPage,
  onPageChange,
  isDragging = false,
  onDropOnPage,
}: PaginationBarProps) {
  const [dragHoverPage, setDragHoverPage] = useState<number | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) return null;

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(totalItems, safePage * pageSize);

  const clearHover = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setDragHoverPage(null);
  };

  const handlePageDragEnter = (page: number) => {
    if (!isDragging) return;
    setDragHoverPage(page);
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (page !== safePage) {
      hoverTimerRef.current = setTimeout(() => {
        onPageChange(page);
        setDragHoverPage(null);
      }, 450);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#DCE3EC] text-xs text-slate-600">
      <p className="tabular-nums">
        Showing <strong className="text-[#062A53]">{start}</strong>–
        <strong className="text-[#062A53]">{end}</strong> of{" "}
        <strong className="text-[#062A53]">{totalItems}</strong> items
        {isDragging && (
          <span className="ml-2 text-[#0054A6] font-semibold">
            (Drag onto a page number to move across pages)
          </span>
        )}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          aria-label="Previous page"
          className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white hover:border-[#0054A6] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 font-semibold cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Prev</span>
        </button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            onDragOver={(e) => {
              if (!isDragging) return;
              e.preventDefault();
            }}
            onDragEnter={() => handlePageDragEnter(page)}
            onDragLeave={clearHover}
            onDrop={(e) => {
              if (!isDragging) return;
              e.preventDefault();
              clearHover();
              onDropOnPage?.(page);
              onPageChange(page);
            }}
            className={`w-8 h-8 rounded-[4px] font-bold tabular-nums cursor-pointer transition-colors ${
              dragHoverPage === page
                ? "bg-[#D91E2A] text-white ring-2 ring-[#D91E2A]/40"
                : page === safePage
                  ? "bg-[#0054A6] text-white"
                  : isDragging
                    ? "border-2 border-dashed border-[#0054A6] bg-blue-50/40 text-[#062A53]"
                    : "border border-[#DCE3EC] bg-white text-[#062A53] hover:border-[#0054A6]"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          aria-label="Next page"
          className="h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white hover:border-[#0054A6] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 font-semibold cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
