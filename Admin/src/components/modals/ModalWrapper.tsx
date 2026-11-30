"use client";

import { X } from "lucide-react";

interface ModalWrapperProps {
  title: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}

export function ModalWrapper({
  title,
  onClose,
  maxWidth = "max-w-lg",
  children,
}: ModalWrapperProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#062A53]/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-[4px] border border-[#DCE3EC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="bg-[#0054A6] text-white px-5 py-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-[4px] hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
