import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "চেকআউট | ওয়াজিহা মোটরস পার্টস স্টোর",
  description:
    "ঢাকার ভেতরে ও বাইরে দ্রুত ডেলিভারি এবং বিকাশ বা নগদ পেমেন্টের মাধ্যমে আপনার পার্টস অর্ডার সম্পন্ন করুন।",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
