import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "গ্যালারি | ওয়াজিহা মোটরস",
  description:
    "ওয়াজিহা মোটরস শোরুম, আধুনিক সার্ভিস বে, জেনুইন অটো পার্টস এবং গাড়ি ডেলিভারির ছবির গ্যালারি।",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
