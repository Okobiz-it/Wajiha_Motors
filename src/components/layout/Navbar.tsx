"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarCheck, Menu, ShoppingCart, Wrench, X, ChevronRight } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Buy Cars", href: "/cars" },
  { label: "Buy Parts", href: "/parts" },
  { label: "Auto Services", href: "/services" },
  { label: "Contact Us", href: "/#footer" },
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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-[#0B192C] flex items-center justify-center relative overflow-hidden group-hover:bg-[#142640] transition-colors">
              <div className="absolute -right-2 -bottom-2 w-6 h-6 bg-[#D91E2A] rotate-45" />
              <Wrench className="w-5 h-5 text-white relative z-10" aria-hidden="true" />
            </div>
            <div className="font-heading text-2xl font-extrabold tracking-tight uppercase leading-none">
              <span className="text-[#D91E2A]">Fix</span>
              <span className="text-[#0B192C]">Turbo</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#D91E2A] bg-red-50"
                      : "text-[#0B192C] hover:text-[#D91E2A] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-[#F4F6F9] text-[#0B192C] hover:border-[#D91E2A] hover:text-[#D91E2A] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#D91E2A] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openBookingModal({ mode: "appointment" })}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>

            <button
              ref={openBtnRef}
              type="button"
              onClick={openMobileDrawer}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] text-[#0B192C] hover:bg-slate-50 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native <dialog> Swipeable Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation menu"
        className="ft-drawer ft-drawer--left"
      >
        <div ref={scrollerRef} className="ft-drawer-scroller">
          <nav ref={sheetRef} className="ft-drawer-sheet shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 bg-[#0B192C] text-white">
              <div className="font-heading text-xl font-extrabold uppercase tracking-tight">
                <span className="text-[#D91E2A]">Fix</span>
                <span>Turbo</span>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeMobileDrawer}
                aria-label="Close menu"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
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
                    className={`flex items-center justify-between px-4 py-3 rounded-lg font-semibold text-sm transition-colors ${
                      active
                        ? "bg-red-50 text-[#D91E2A]"
                        : "text-[#0B192C] hover:bg-[#F4F6F9]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            <div className="p-4 border-t border-[#E2E8F0] bg-[#F4F6F9] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  closeMobileDrawer();
                  openBookingModal({ mode: "appointment" });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
