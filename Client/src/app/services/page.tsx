import type { Metadata } from "next";
import { Suspense } from "react";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "অটো সার্ভিস ও কম্বো প্যাকেজ | ওয়াজিহা মোটরস",
  description:
    "এক্সপ্রেস কার ওয়াশ, ডিটেইলিং ও ওয়াক্স, মেকানিক্যাল মেইনটেন্যান্স এবং সাশ্রয়ী সার্ভিস কম্বো বুক করুন।",
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          ওয়াজিহা মোটরস সার্ভিস প্যাকেজ লোড হচ্ছে...
        </div>
      }
    >
      <ServicesClient />
    </Suspense>
  );
}
