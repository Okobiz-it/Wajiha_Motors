"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  ChevronRight,
  MapPin,
  Menu,
  PhoneCall,
  ShoppingCart,
  X,
} from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";

const NAV_LINKS = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "গাড়ি কিনুন", href: "/cars" },
  { label: "গাড়ির পার্টস", href: "/parts" },
  { label: "গাড়ির অ্যাক্সেসরিজ", href: "/accessories" },
  { label: "অটো সার্ভিস", href: "/services" },
  { label: "গ্যালারি", href: "/gallery" },
  { label: "যোগাযোগ", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, openCart, openBookingModal } = useFixTurbo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  const openMobileDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    setMobileOpen(true);
    if (!drawer.open) drawer.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeMobileDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    if (!CSS.supports("animation-timeline: scroll()")) {
      const onScroll = () => {
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / (sheet.offsetWidth || 1)));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", onScroll, { passive: true });
    }

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setMobileOpen(false);
        } else if (entry.intersectionRatio === 1) {
          setMobileOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const onCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeMobileDrawer();
      }
    };
    const onDialogClick = (e: MouseEvent) => {
      if (!sheet.contains(e.target as Node)) {
        closeMobileDrawer();
      }
    };

    drawer.addEventListener("cancel", onCancel);
    drawer.addEventListener("click", onDialogClick);
    return () => {
      observer.disconnect();
      drawer.removeEventListener("cancel", onCancel);
      drawer.removeEventListener("click", onDialogClick);
    };
  }, [closeMobileDrawer]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="border-b border-[#DCE3EC]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/wm-logo.png"
                alt="ওয়াজিহা মোটরস লোগো"
                width={185}
                height={52}
                priority
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href="tel:+8801715796781"
                aria-label="কল করুন: ০১৭১৫-৭৯৬৭৮১"
                className="inline-flex xl:hidden items-center justify-center w-10 h-10 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-[#D91E2A] hover:border-[#0054A6] transition-colors"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="https://maps.google.com/maps?q=23.7928448,90.3643136&z=14"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ম্যাপে দেখুন"
                className="inline-flex sm:hidden items-center justify-center w-10 h-10 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-[#D91E2A] hover:border-[#0054A6] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="tel:+8801715796781"
                className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-xs font-bold text-[#062A53] hover:border-[#0054A6] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                <span>০১৭১৫-৭৯৬৭৮১</span>
              </a>

              <a
                href="https://maps.google.com/maps?q=23.7928448,90.3643136&z=14"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#F5F7FA] border border-[#DCE3EC] text-xs font-bold text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D91E2A]" aria-hidden="true" />
                <span>ম্যাপে লোকেশন  দেখুন</span>
              </a>

              <button
                type="button"
                onClick={openCart}
                aria-label={`শপিং কার্ট খুলুন, ${cartCount} টি পণ্য`}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] text-[#062A53] hover:border-[#0054A6] hover:text-[#0054A6] transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-[4px] bg-[#D91E2A] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => openBookingModal({ mode: "appointment" })}
                className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs tracking-wide shadow-xs transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>সার্ভিস বুকিং</span>
              </button>

              <button
                ref={openBtnRef}
                type="button"
                onClick={openMobileDrawer}
                aria-label="মেনু খুলুন"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#DCE3EC] text-[#062A53] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block bg-[#0054A6] text-white">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-center">
            <nav aria-label="মূল নেভিগেশন" className="flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-5 h-11 inline-flex items-center font-heading text-xs font-bold tracking-wide transition-colors border-b-2 ${
                      active
                        ? "bg-[#062A53] text-white border-[#D91E2A]"
                        : "text-white/95 border-transparent hover:bg-[#004182] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="মোবাইল নেভিগেশন মেনু"
        className="ft-drawer ft-drawer--left"
      >
        <div ref={scrollerRef} className="ft-drawer-scroller">
          <nav ref={sheetRef} className="ft-drawer-sheet shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#DCE3EC]">
              <Image
                src="/images/wm-logo.png"
                alt="ওয়াজিহা মোটরস"
                width={150}
                height={42}
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                autoFocus
                onClick={closeMobileDrawer}
                aria-label="মেনু বন্ধ করুন"
                className="p-2 rounded-[4px] text-[#062A53] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobileDrawer}
                    className={`flex items-center justify-between px-4 py-3 rounded-[4px] font-semibold text-sm transition-colors ${
                      active
                        ? "bg-[#0054A6]/10 text-[#0054A6]"
                        : "text-[#062A53] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            <div className="p-4 border-t border-[#DCE3EC] bg-[#F5F7FA] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  closeMobileDrawer();
                  openBookingModal({ mode: "appointment" });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm tracking-wide cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>সার্ভিস বুকিং</span>
              </button>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
