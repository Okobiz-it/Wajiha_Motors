import type { Metadata } from "next";
import { Suspense } from "react";
import { CarsListingClient } from "@/components/cars/CarsListingClient";

export const metadata: Metadata = {
  title: "Cars for Sale | FixTurbo Automotive",
  description:
    "Browse new and 180-point certified refurbished SUVs, sedans, trucks, hatchbacks, and coupes with transparent pricing.",
};

export default function CarsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          Loading FixTurbo vehicle inventory...
        </div>
      }
    >
      <CarsListingClient />
    </Suspense>
  );
}
