import type { Metadata } from "next";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { FixTurboProvider } from "@/context/FixTurboContext";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { BookingModal } from "@/components/modals/BookingModal";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ওয়াজিহা মোটরস | গাড়ি, জেনুইন অটো পার্টস ও অটো সার্ভিসিং",
  description:
    "বাংলাদেশের বিশ্বস্ত অটোমোবাইল হাব: নতুন ও পরীক্ষিত রিকন্ডিশনড গাড়ি, শতভাগ আসল অটো পার্টস এবং দক্ষ ইঞ্জিনিয়ার দ্বারা গাড়ি সার্ভিসিং।",
  icons: {
    icon: "/images/wm-icon.png?v=2",
    shortcut: "/images/wm-icon.png?v=2",
    apple: "/images/wm-icon.png?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${anekBangla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B192C]">
        <MotionProvider>
          <FixTurboProvider>
            <ScrollToTop />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <BookingModal />
            <ToastContainer />
          </FixTurboProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
