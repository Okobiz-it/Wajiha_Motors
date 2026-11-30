import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getStorefrontData } from "@/lib/storefront";
import { PartsListingClient } from "@/components/parts/PartsListingClient";

export const metadata: Metadata = {
  title: "অটো পার্টস স্টোর | ওয়াজিহা মোটরস",
  description:
    "অরিজিনাল ব্রেক রোটার, অ্যালয় হুইল, এলইডি হেডলাইট, সিনথেটিক অয়েল, সাসপেনশন কিট ও গাড়ি অ্যাক্সেসরিজ কিনুন।",
};

async function PartsListingLoader() {
  await connection();
  const storefront = await getStorefrontData();
  return (
    <PartsListingClient
      parts={storefront.parts}
      categories={storefront.categories}
      brands={storefront.brands}
    />
  );
}

export default function PartsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          ওয়াজিহা মোটরস পার্টস ক্যাটালগ লোড হচ্ছে...
        </div>
      }
    >
      <PartsListingLoader />
    </Suspense>
  );
}
