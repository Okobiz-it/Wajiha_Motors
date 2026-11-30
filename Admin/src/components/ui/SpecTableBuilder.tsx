"use client";

import { Plus, Trash2 } from "lucide-react";

export interface SpecPair {
  id: string;
  key: string;
  value: string;
}

interface SpecTableBuilderProps {
  title: string;
  addLabel?: string;
  rows: SpecPair[];
  onChange: (rows: SpecPair[]) => void;
}

/**
 * 2-column (left & right) specification builder mirroring the Client detail tables.
 * Clicking Add appends a pair of rows (one left, one right) for balanced columns.
 */
export function SpecTableBuilder({
  title,
  addLabel = "Add Specification",
  rows,
  onChange,
}: SpecTableBuilderProps) {
  const handleAddPair = () => {
    const base = Date.now();
    onChange([
      ...rows,
      { id: `sp-${base}-1`, key: "", value: "" },
      { id: `sp-${base}-2`, key: "", value: "" },
    ]);
  };

  const updateRow = (id: string, field: "key" | "value", val: string) => {
    onChange(rows.map((r) => (r.id === id ? { ...r, [field]: val } : r)));
  };

  const removeRow = (id: string) => {
    onChange(rows.filter((r) => r.id !== id));
  };

  const mid = Math.ceil(rows.length / 2);
  const leftRows = rows.slice(0, mid);
  const rightRows = rows.slice(mid);

  const renderColumn = (colRows: SpecPair[], colLabel: string) => (
    <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-3 space-y-2.5">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0054A6]">{colLabel}</p>
      {colRows.length === 0 ? (
        <p className="text-xs text-slate-400 py-3 text-center">No rows in this column yet.</p>
      ) : (
        colRows.map((row) => (
          <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              value={row.key}
              onChange={(e) => updateRow(row.id, "key", e.target.value)}
              placeholder="Label (e.g. Engine)"
              className="col-span-5 h-9 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs font-semibold text-[#062A53]"
            />
            <input
              value={row.value}
              onChange={(e) => updateRow(row.id, "value", e.target.value)}
              placeholder="Value (e.g. 2.5L Hybrid)"
              className="col-span-6 h-9 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs text-slate-700"
            />
            <button
              type="button"
              onClick={() => removeRow(row.id)}
              aria-label="Remove specification row"
              className="col-span-1 h-9 flex items-center justify-center rounded-[4px] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase text-slate-500">{title}</span>
        <button
          type="button"
          onClick={handleAddPair}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{addLabel}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {renderColumn(leftRows, "Left Column")}
        {renderColumn(rightRows, "Right Column")}
      </div>
    </div>
  );
}

export function specsRecordToPairs(specs?: Record<string, string>): SpecPair[] {
  if (!specs) return [];
  return Object.entries(specs).map(([key, value], idx) => ({
    id: `sp-init-${idx}-${key}`,
    key,
    value,
  }));
}

export function pairsToSpecsRecord(rows: SpecPair[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const row of rows) {
    const k = row.key.trim();
    const v = row.value.trim();
    if (k && v) out[k] = v;
  }
  return out;
}
