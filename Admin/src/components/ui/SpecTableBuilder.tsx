"use client";

import { Plus, Trash2 } from "lucide-react";

export interface SpecPair {
  id: string;
  label: string;
  value: string;
}

interface SpecTableBuilderProps {
  title?: string;
  addButtonLabel?: string;
  pairs: SpecPair[];
  onChange: (next: SpecPair[]) => void;
}

/**
 * Unified single-table specification builder in Admin.
 * Client details pages automatically balance specs across left and right columns.
 */
export function SpecTableBuilder({
  title = "বিস্তারিত স্পেসিফিকেশন (Auto-splits into 2 columns on storefront)",
  addButtonLabel = "Add Specification",
  pairs,
  onChange,
}: SpecTableBuilderProps) {
  const handleAddRow = () => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    onChange([...pairs, { id: `spec-${uid}`, label: "", value: "" }]);
  };

  const handleUpdate = (id: string, field: "label" | "value", val: string) => {
    onChange(pairs.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  };

  const handleDelete = (id: string) => {
    onChange(pairs.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-bold uppercase text-slate-500">{title}</label>
        <button
          type="button"
          onClick={handleAddRow}
          className="h-8 px-3 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white font-heading font-bold text-[11px] uppercase inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      {pairs.length === 0 ? (
        <div className="p-4 rounded-[4px] border border-dashed border-[#DCE3EC] bg-[#F5F7FA] text-center text-xs text-slate-500">
          No specification rows yet. Click &ldquo;{addButtonLabel}&rdquo; to add rows.
        </div>
      ) : (
        <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden divide-y divide-[#DCE3EC]">
          <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-white text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <span className="col-span-5">Specification Label</span>
            <span className="col-span-6">Value / Detail</span>
            <span className="col-span-1 text-right">Action</span>
          </div>
          {pairs.map((item) => (
            <div key={item.id} className="grid grid-cols-12 items-center gap-2 p-2.5 bg-white">
              <input
                type="text"
                placeholder="Label (e.g. Engine / Material)"
                value={item.label}
                onChange={(e) => handleUpdate(item.id, "label", e.target.value)}
                className="col-span-5 h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/50 text-xs font-medium text-[#062A53] focus:bg-white focus:outline-none focus:border-[#0054A6]"
              />
              <input
                type="text"
                placeholder="Value (e.g. 2.5L Hybrid)"
                value={item.value}
                onChange={(e) => handleUpdate(item.id, "value", e.target.value)}
                className="col-span-6 h-9 px-3 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA]/50 text-xs text-[#062A53] focus:bg-white focus:outline-none focus:border-[#0054A6]"
              />
              <div className="col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Remove row"
                  className="p-1.5 text-slate-400 hover:text-[#D91E2A] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function specsRecordToPairs(specs?: Record<string, string>): SpecPair[] {
  if (!specs) return [];
  return Object.entries(specs).map(([label, value], idx) => ({
    id: `spec-init-${idx}`,
    label,
    value,
  }));
}

export function pairsToSpecsRecord(pairs: SpecPair[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of pairs) {
    const k = p.label.trim();
    const v = p.value.trim();
    if (k && v) {
      out[k] = v;
    }
  }
  return out;
}
