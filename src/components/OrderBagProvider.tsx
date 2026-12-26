"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { Dish, formatPrice } from "@/data/menu";
import { EASE_EXPO } from "@/components/motion/primitives";

export interface BagItem {
  dish: Dish;
  qty: number;
}

interface OrderBagContextValue {
  items: BagItem[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  addItem: (dish: Dish) => void;
  updateQty: (slug: string, delta: number) => void;
  removeItem: (slug: string) => void;
  clearBag: () => void;
  toast: string | null;
}

const OrderBagContext = createContext<OrderBagContextValue | null>(null);

export function useOrderBag() {
  const ctx = useContext(OrderBagContext);
  if (!ctx) throw new Error("useOrderBag must be used inside OrderBagProvider");
  return ctx;
}

const STORAGE_KEY = "tsukimi_bag_v1";

export function OrderBagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2400);
  }

  function addItem(dish: Dish) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.dish.slug === dish.slug);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { dish, qty: 1 }];
    });
    showToast(`${dish.name} added to bowl`);
  }

  function updateQty(slug: string, delta: number) {
    setItems((prev) =>
      prev
        .map((i) => (i.dish.slug === slug ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(slug: string) {
    setItems((prev) => prev.filter((i) => i.dish.slug !== slug));
  }

  function clearBag() {
    setItems([]);
  }

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.dish.price * i.qty, 0);

  return (
    <OrderBagContext.Provider
      value={{ items, count, subtotal, open, setOpen, addItem, updateQty, removeItem, clearBag, toast }}
    >
      {children}

      {/* Slide-over Order Bag Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="bag-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50"
            />
            <motion.aside
              key="bag-drawer"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: EASE_EXPO }}
              aria-label="Order bag"
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[var(--sumi)] text-[var(--washi)] z-50 flex flex-col border-l border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between px-7 py-6 border-b border-dashed border-white/20">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-[var(--yuzu)]" />
                  <h2 className="font-display text-3xl tracking-tight">
                    Your Order ({count})
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close order bag"
                  className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-[var(--yuzu)] hover:text-[var(--sumi)] hover:border-[var(--yuzu)] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-7 py-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16">
                    <span className="font-jp text-5xl text-[var(--yuzu)]/50">月見</span>
                    <p className="text-lg text-[var(--washi)]/80">Your bowl is empty.</p>
                    <Link
                      href="/menu"
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] px-6 py-3 font-bold uppercase text-sm tracking-wider hover:bg-[var(--yuzu-bright)] transition-colors"
                    >
                      Explore Menu
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-dashed divide-white/15">
                    <AnimatePresence initial={false}>
                      {items.map(({ dish, qty }) => (
                        <motion.li
                          key={dish.slug}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ duration: 0.28, ease: EASE_EXPO }}
                          className="py-5 flex gap-4 items-center"
                        >
                          <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[var(--washi)] shrink-0 p-1">
                            <Image
                              src={dish.image}
                              alt={dish.name}
                              fill
                              className="object-contain"
                              sizes="80px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/dishes/${dish.slug}`}
                              onClick={() => setOpen(false)}
                              className="font-bold text-base hover:text-[var(--yuzu)] transition-colors truncate block"
                            >
                              {dish.name}
                            </Link>
                            <p className="text-xs text-[var(--washi)]/60 font-jp">{dish.kanji}</p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-white/20">
                                <button
                                  onClick={() => updateQty(dish.slug, -1)}
                                  aria-label={`Decrease ${dish.name}`}
                                  className="w-8 h-8 flex items-center justify-center hover:text-[var(--yuzu)]"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-6 text-center text-sm font-bold">{qty}</span>
                                <button
                                  onClick={() => updateQty(dish.slug, 1)}
                                  aria-label={`Increase ${dish.name}`}
                                  className="w-8 h-8 flex items-center justify-center hover:text-[var(--yuzu)]"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="font-bold text-[var(--yuzu)]">
                                {formatPrice(dish.price * qty)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div
                  style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 0px))" }}
                  className="px-7 pt-6 border-t border-dashed border-white/20 bg-[var(--sumi-soft)]"
                >
                  <div className="flex items-center justify-between text-sm text-[var(--washi)]/70 mb-2">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xl font-bold mb-5">
                    <span>Total</span>
                    <span className="text-[var(--yuzu)]">{formatPrice(subtotal)}</span>
                  </div>
                  <Link
                    href="/reserve"
                    onClick={() => setOpen(false)}
                    className="w-full h-13 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-[var(--yuzu-bright)] active:scale-[0.98] transition-[background-color,color,transform] duration-200"
                  >
                    Reserve Table & Pre-Order
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="bag-toast"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
            role="status"
            style={{ bottom: "max(1.5rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))" }}
            className="fixed left-1/2 -translate-x-1/2 z-50 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] px-6 py-3 font-bold text-sm shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </OrderBagContext.Provider>
  );
}
