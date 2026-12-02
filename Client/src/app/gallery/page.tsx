import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getStorefrontData } from "@/lib/storefront";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "গ্যালারি | ওয়াজিহা মোটরস",
  description:
    "ওয়াজিহা মোটরস শোরুম, আধুনিক সার্ভিস বে, জেনুইন অটো পার্টস এবং গাড়ি ডেলিভারির ছবির গ্যালারি।",
};

async function GalleryLoader() {
  await connection();
  const storefront = await getStorefrontData();
  return <GalleryClient items={storefront.gallery} />;
}

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          গ্যালারি লোড হচ্ছে...
        </div>
      }
    >
      <GalleryLoader />
    </Suspense>
  );
}
