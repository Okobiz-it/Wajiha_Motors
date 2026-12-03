import type { Metadata } from "next";
import { Barlow, Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";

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

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WAJIAH MOTORS Admin | Automotive CMS & Control Dashboard",
  description:
    "Manage WAJIAH MOTORS vehicle inventory, genuine OEM parts, accessories, service combos, categories, brands, hero banners, inquiries, and orders.",
  icons: {
    icon: "/images/wm-icon.png?v=2",
    shortcut: "/images/wm-icon.png?v=2",
    apple: "/images/wm-icon.png?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable} ${hindSiliguri.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F5F7FA] text-[#062A53]">{children}</body>
    </html>
  );
}
