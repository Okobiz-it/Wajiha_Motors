"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

interface SlugFieldProps {
  prefix: string;
  value: string;
  error: string | null;
  onChange: (next: string) => void;
  onRegenerate: () => void;
}

export function SlugField({
  prefix,
  value,
  error,
  onChange,
  onRegenerate,
}: SlugFieldProps) {
  return (
    <div className="sm:col-span-2 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-bold uppercase text-slate-500">
          URL Slug *
        </label>
        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0054A6] hover:text-[#D91E2A] cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Auto-generate from title
        </button>
      </div>
      <div
        className={`flex items-center h-10 rounded-[4px] border overflow-hidden ${
          error ? "border-[#D91E2A] bg-red-50/30" : "border-[#DCE3EC] bg-white focus-within:border-[#0054A6]"
        }`}
      >
        <span className="px-3 h-full inline-flex items-center bg-[#F5F7FA] border-r border-[#DCE3EC] text-xs font-mono text-slate-500 shrink-0">
          {prefix}
        </span>
        <input
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="auto-generated-url-slug"
          className="flex-1 h-full px-3 text-sm font-mono text-[#062A53] bg-transparent focus:outline-none"
        />
      </div>
      {error && (
        <p className="text-xs font-bold text-[#D91E2A] flex items-center gap-1 pt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
