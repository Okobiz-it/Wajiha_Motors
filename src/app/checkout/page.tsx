import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout | FixTurbo Parts Store",
  description:
    "Complete your FixTurbo car parts order with Inside/Outside Dhaka delivery and bKash or Nagad payment.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
