"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useFixTurbo } from "@/context/FixTurboContext";

export function CartDrawer() {
  const router = useRouter();
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useFixTurbo();

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  const slideClose = useCallback(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    const openDrawer = async () => {
      if (!drawer.open) drawer.showModal();
      if (!CSS.supports("scroll-initial-target", "nearest")) {
        scroller.scrollTo({ left: 0, behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
      scroller.scrollTo({ left: scroller.scrollWidth, behavior: "auto" });
    };

    if (isCartOpen) {
      openDrawer();
    } else if (drawer.open) {
      slideClose();
    }
  }, [isCartOpen, slideClose]);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    if (!CSS.supports("animation-timeline: scroll()")) {
      const onScroll = () => {
        const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
        const ratio = Math.max(0, Math.min(1, scroller.scrollLeft / maxScroll));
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
          closeCart();
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const onCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        slideClose();
      }
    };
    const onDialogClick = (e: MouseEvent) => {
      if (!sheet.contains(e.target as Node)) {
        slideClose();
      }
    };

    drawer.addEventListener("cancel", onCancel);
    drawer.addEventListener("click", onDialogClick);
    return () => {
      observer.disconnect();
      drawer.removeEventListener("cancel", onCancel);
      drawer.removeEventListener("click", onDialogClick);
    };
  }, [closeCart, slideClose]);

  const handleProceedToCheckout = () => {
    slideClose();
    router.push("/checkout");
  };

  return (
    <dialog
      ref={drawerRef}
      id="cart-drawer"
      aria-label="Shopping Cart"
      className="ft-drawer ft-drawer--right"
    >
      <div ref={scrollerRef} className="ft-drawer-scroller">
        <aside ref={sheetRef} className="ft-drawer-sheet shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#0B192C] text-white border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#D91E2A]" aria-hidden="true" />
              <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide">
                Parts Cart ({cartCount})
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              onClick={slideClose}
              aria-label="Close shopping cart"
              className="p-2 rounded-[4px] text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-2 overflow-y-auto flex-1">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-14 h-14 rounded-[4px] bg-[#F4F6F9] border border-[#E2E8F0] text-slate-400 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-xl font-bold text-[#0B192C] uppercase">
                    Your Cart is Empty
                  </h3>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Add genuine OEM brake rotors, forged wheels, headlights, or fluids to begin checkout.
                  </p>
                </div>
                <Link
                  href="/parts"
                  onClick={slideClose}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-xs uppercase tracking-wider"
                >
                  Explore Car Parts
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {cartItems.map(({ part, quantity }) => (
                  <div key={part.id} className="py-4 flex gap-3.5 items-start">
                    <Link
                      href={`/parts/${part.slug}`}
                      onClick={slideClose}
                      className="relative w-20 h-20 rounded-[4px] overflow-hidden bg-[#F4F6F9] shrink-0 border border-[#E2E8F0]"
                    >
                      <Image
                        src={part.images[0]}
                        alt={part.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/parts/${part.slug}`}
                            onClick={slideClose}
                            className="font-semibold text-sm text-[#0B192C] hover:text-[#D91E2A] line-clamp-2 leading-snug block"
                          >
                            {part.name}
                          </Link>
                          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                            {part.brand} • {part.sku}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(part.id)}
                          aria-label={`Remove ${part.name} from cart`}
                          className="p-1 text-slate-400 hover:text-[#D91E2A] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(part.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${part.name}`}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[#0B192C] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#0B192C] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(part.id, quantity + 1)}
                            aria-label={`Increase quantity of ${part.name}`}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[#0B192C] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-heading font-extrabold text-base text-[#0B192C] tabular-nums">
                          ৳{(part.price * quantity).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#E2E8F0] bg-[#F4F6F9] space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline tabular-nums">
                  <span className="text-sm font-semibold text-slate-600">Subtotal</span>
                  <span className="font-heading text-2xl font-extrabold text-[#D91E2A]">
                    ৳{cartSubtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Inside Dhaka (৳60) / Outside Dhaka (৳120) &amp; bKash/Nagad selected at checkout.
                </p>
              </div>

              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full h-12 px-4 rounded-[4px] bg-[#D91E2A] hover:bg-[#B91C1C] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </aside>
      </div>
    </dialog>
  );
}
