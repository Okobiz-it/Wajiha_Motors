import type { Metadata } from "next";
import { Suspense } from "react";
import { PartsListingClient } from "@/components/parts/PartsListingClient";

export const metadata: Metadata = {
  title: "Auto Parts Store | FixTurbo",
  description:
    "Shop OEM brake rotors, forged alloy wheels, LED headlights, synthetic motor oils, suspension kits, and interior accessories.",
};

export default function PartsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          Loading FixTurbo parts catalog...
        </div>
      }
    >
      <PartsListingClient />
    </Suspense>
  );
}
