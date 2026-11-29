"use client";

import React, { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import type { AutoService, Car, CarPart } from "@/data/types";

export interface CartItem {
  part: CarPart;
  quantity: number;
}

export type BookingMode = "appointment" | "test-drive" | "buy-car" | "trade-in";

export interface BookingModalState {
  isOpen: boolean;
  mode: BookingMode;
  car?: Car | null;
  service?: AutoService | null;
}

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "info";
}

interface FixTurboContextValue {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartTax: number;
  cartTotal: number;
  addToCart: (part: CarPart, quantity?: number) => void;
  removeFromCart: (partId: string) => void;
  updateQuantity: (partId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  wishlistIds: string[];
  toggleWishlist: (partId: string) => void;

  bookingModal: BookingModalState;
  openBookingModal: (opts?: { mode?: BookingMode; car?: Car | null; service?: AutoService | null }) => void;
  closeBookingModal: () => void;

  isSignInOpen: boolean;
  openSignInModal: () => void;
  closeSignInModal: () => void;
  signedInUser: string | null;
  signIn: (email: string) => void;
  signOut: () => void;

  toasts: ToastItem[];
  showToast: (message: string, type?: "success" | "info") => void;
  dismissToast: (id: string) => void;
}

const FixTurboContext = createContext<FixTurboContextValue | null>(null);

const CART_STORAGE_KEY = "WAJIAH MOTORS_cart_v1";
const WISHLIST_STORAGE_KEY = "WAJIAH MOTORS_wishlist_v1";

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

function createStorageStore<T>(key: string, fallback: T) {
  let cachedRaw: string | null = null;
  let cachedVal: T = fallback;
  const listeners = new Set<() => void>();

  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) cb();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  };

  const getSnapshot = (): T => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== cachedRaw) {
        cachedRaw = raw;
        if (raw) {
          const parsed = JSON.parse(raw);
          cachedVal = Array.isArray(parsed) ? (parsed as T) : fallback;
        } else {
          cachedVal = fallback;
        }
      }
      return cachedVal;
    } catch {
      return fallback;
    }
  };

  const getServerSnapshot = (): T => fallback;

  const write = (updater: T | ((prev: T) => T)) => {
    const current = getSnapshot();
    const next = typeof updater === "function" ? (updater as (prev: T) => T)(current) : updater;
    try {
      const raw = JSON.stringify(next);
      cachedRaw = raw;
      cachedVal = next;
      localStorage.setItem(key, raw);
    } catch {
      cachedVal = next;
    }
    listeners.forEach((cb) => cb());
  };

  return { subscribe, getSnapshot, getServerSnapshot, write };
}

const cartStore = createStorageStore<CartItem[]>(CART_STORAGE_KEY, EMPTY_CART);
const wishlistStore = createStorageStore<string[]>(WISHLIST_STORAGE_KEY, EMPTY_WISHLIST);

export function FixTurboProvider({ children }: { children: React.ReactNode }) {
  const cartItems = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );
  const wishlistIds = useSyncExternalStore(
    wishlistStore.subscribe,
    wishlistStore.getSnapshot,
    wishlistStore.getServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    mode: "appointment",
    car: null,
    service: null,
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: "success" | "info" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (part: CarPart, quantity = 1) => {
      if (!part.inStock) {
        showToast(`${part.name} is currently out of stock.`, "info");
        return;
      }
      cartStore.write((prev) => {
        const existing = prev.find((item) => item.part.id === part.id);
        if (existing) {
          return prev.map((item) =>
            item.part.id === part.id
              ? { ...item, quantity: Math.min(item.quantity + quantity, part.stockCount || 99) }
              : item
          );
        }
        return [...prev, { part, quantity }];
      });
      showToast(`Added "${part.name}" to your cart.`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((partId: string) => {
    cartStore.write((prev) => prev.filter((item) => item.part.id !== partId));
  }, []);

  const updateQuantity = useCallback((partId: string, quantity: number) => {
    if (quantity <= 0) {
      cartStore.write((prev) => prev.filter((item) => item.part.id !== partId));
      return;
    }
    cartStore.write((prev) =>
      prev.map((item) =>
        item.part.id === partId ? { ...item, quantity: Math.min(quantity, item.part.stockCount || 99) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    cartStore.write([]);
  }, []);

  const toggleWishlist = useCallback(
    (partId: string) => {
      wishlistStore.write((prev) => {
        const exists = prev.includes(partId);
        showToast(exists ? "Removed from wishlist." : "Saved to wishlist.", "info");
        return exists ? prev.filter((id) => id !== partId) : [...prev, partId];
      });
    },
    [showToast]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openBookingModal = useCallback(
    (opts?: { mode?: BookingMode; car?: Car | null; service?: AutoService | null }) => {
      setBookingModal({
        isOpen: true,
        mode: opts?.mode ?? "appointment",
        car: opts?.car ?? null,
        service: opts?.service ?? null,
      });
    },
    []
  );

  const closeBookingModal = useCallback(() => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openSignInModal = useCallback(() => setIsSignInOpen(true), []);
  const closeSignInModal = useCallback(() => setIsSignInOpen(false), []);

  const signIn = useCallback(
    (email: string) => {
      const displayName = email.split("@")[0] || "Driver";
      setSignedInUser(displayName);
      setIsSignInOpen(false);
      showToast(`Welcome back, ${displayName}!`);
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    setSignedInUser(null);
    showToast("Signed out of WAJIAH MOTORS.", "info");
  }, [showToast]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );
  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.part.price * item.quantity, 0),
    [cartItems]
  );
  const cartTax = useMemo(() => cartSubtotal * 0.08, [cartSubtotal]);
  const cartTotal = useMemo(() => cartSubtotal + cartTax, [cartSubtotal, cartTax]);

  const value: FixTurboContextValue = {
    cartItems,
    cartCount,
    cartSubtotal,
    cartTax,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    openCart,
    closeCart,
    wishlistIds,
    toggleWishlist,
    bookingModal,
    openBookingModal,
    closeBookingModal,
    isSignInOpen,
    openSignInModal,
    closeSignInModal,
    signedInUser,
    signIn,
    signOut,
    toasts,
    showToast,
    dismissToast,
  };

  return <FixTurboContext.Provider value={value}>{children}</FixTurboContext.Provider>;
}

export function useFixTurbo() {
  const ctx = useContext(FixTurboContext);
  if (!ctx) {
    throw new Error("useFixTurbo must be used within a FixTurboProvider");
  }
  return ctx;
}
