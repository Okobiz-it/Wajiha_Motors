"use client";

import {
  Children,
  isValidElement,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOptionItem {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  className?: string;
  "aria-label"?: string;
  required?: boolean;
  children: ReactNode;
}

/**
 * Accessible custom dropdown that caps the menu at 5 visible items (~200px)
 * with a vertical scrollbar when options exceed 5 items.
 */
export function CustomSelect({
  id,
  value,
  onChange,
  className = "",
  "aria-label": ariaLabel,
  children,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const options = useMemo<SelectOptionItem[]>(() => {
    const list: SelectOptionItem[] = [];
    Children.forEach(children, (child) => {
      if (isValidElement<{ value?: string; children?: ReactNode }>(child) && child.type === "option") {
        const optVal = String(child.props.value ?? "");
        const optLabel =
          typeof child.props.children === "string" || typeof child.props.children === "number"
            ? String(child.props.children)
            : optVal;
        list.push({ value: optVal, label: optLabel });
      }
    });
    return list;
  }, [children]);

  const selectedOption = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center justify-between gap-2 text-left cursor-pointer ${className}`}
      >
        <span className="truncate">{selectedOption?.label ?? ""}</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 top-full mt-1 z-50 max-h-[200px] overflow-y-auto rounded-[4px] border border-[#DCE3EC] bg-white shadow-lg py-1"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange({ target: { value: opt.value } });
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0054A6] text-white font-semibold"
                      : "text-[#0B192C] hover:bg-[#F5F7FA]"
                  }`}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
