import type { Metadata } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";
import { FixTurboProvider } from "@/context/FixTurboContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { BookingModal } from "@/components/modals/BookingModal";
import { ToastContainer } from "@/components/ui/ToastContainer";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FixTurbo | Cars, Genuine Auto Parts & Certified Car Care",
  description:
    "Your one-stop automotive destination: buy new & certified refurbished cars, shop genuine OEM & performance parts, and book professional car care combos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0B192C]">
        <FixTurboProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <BookingModal />
          <ToastContainer />
        </FixTurboProvider>
      </body>
    </html>
  );
}
