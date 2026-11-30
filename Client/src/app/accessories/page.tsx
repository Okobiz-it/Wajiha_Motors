import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getStorefrontData } from "@/lib/storefront";
import { AccessoriesListingClient } from "@/components/accessories/AccessoriesListingClient";

export const metadata: Metadata = {
  title: "কার অ্যাক্সেসরিজ | ওয়াজিহা মোটরস",
  description:
    "স্মার্ট ড্যাশক্যাম, ৩ডি ফ্লোর ম্যাট, এয়ার পিউরিফায়ার, সিট কভার ও গাড়ির প্রিমিয়াম অ্যাক্সেসরিজ কিনুন।",
};

async function AccessoriesListingLoader() {
  await connection();
  const storefront = await getStorefrontData();
  return (
    <AccessoriesListingClient
      accessories={storefront.accessories}
      categories={storefront.categories}
      brands={storefront.brands}
    />
  );
}

export default function AccessoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          ওয়াজিহা মোটরস অ্যাক্সেসরিজ ক্যাটালগ লোড হচ্ছে...
        </div>
      }
    >
      <AccessoriesListingLoader />
    </Suspense>
  );
}
