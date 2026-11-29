"use client";

import type { AutoService } from "@/data/types";
import { useFixTurbo } from "@/context/FixTurboContext";

interface ServiceBookButtonProps {
  service: AutoService;
  label?: string;
  variant?: "red" | "navy";
}

export function ServiceBookButton({
  service,
  label = "Book Now",
  variant = "red",
}: ServiceBookButtonProps) {
  const { openBookingModal } = useFixTurbo();

  return (
    <button
      type="button"
      onClick={() => openBookingModal({ mode: "appointment", service })}
      className={`py-2.5 px-3 rounded-lg font-heading font-bold text-xs uppercase tracking-wider text-center transition-colors cursor-pointer ${
        variant === "red"
          ? "bg-[#D91E2A] hover:bg-[#B91C1C] text-white"
          : "bg-[#0B192C] hover:bg-[#142640] text-white"
      }`}
    >
      {label}
    </button>
  );
}
