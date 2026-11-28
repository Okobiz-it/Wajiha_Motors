import type { Metadata } from "next";
import { Suspense } from "react";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "Auto Services & Combos | FixTurbo",
  description:
    "Book express car washes, detailing & wax, OEM mechanical maintenance, and value service combos with transparent pricing.",
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          Loading FixTurbo service packages...
        </div>
      }
    >
      <ServicesClient />
    </Suspense>
  );
}
