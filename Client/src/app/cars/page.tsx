import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getStorefrontData } from "@/lib/storefront";
import { CarsListingClient } from "@/components/cars/CarsListingClient";

export const metadata: Metadata = {
  title: "গাড়ি কিনুন | ওয়াজিহা মোটরস",
  description:
    "নতুন ও ১৮০-পয়েন্ট পরীক্ষিত রিকন্ডিশনড SUV, সেডান, ট্রাক ও হ্যাচব্যাক গাড়ি দেখুন ওয়াজিহা মোটরস শোরুমে।",
};

async function CarsListingLoader() {
  await connection();
  const storefront = await getStorefrontData();
  return (
    <CarsListingClient
      cars={storefront.cars}
      brands={storefront.brands}
      bodyTypes={storefront.bodyTypes}
      categories={storefront.categories}
    />
  );
}

export default function CarsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          ওয়াজিহা মোটরস গাড়ির সংগ্রহ লোড হচ্ছে...
        </div>
      }
    >
      <CarsListingLoader />
    </Suspense>
  );
}
