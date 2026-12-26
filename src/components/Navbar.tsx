"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO } from "@/components/motion/primitives";

const CENTER_LINKS = [
  { href: "/#dishes", label: "Dishes" },
  { href: "/#menu", label: "Menu" },
  { href: "/#visit", label: "Visit" },
];

const DRAWER_LINKS = [
  { href: "/", label: "Home", jp: "ホーム" },
  { href: "/menu", label: "Full Menu", jp: "お品書き" },
  { href: "/story", label: "Craft & Story", jp: "こだわり" },
  { href: "/reserve", label: "Reserve", jp: "ご予約" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { count, setOpen } = useOrderBag();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Floating centered white pill navbar inspired by WOK WAVE */}
      <header
        style={{ top: "max(12px, env(safe-area-inset-top, 0px))" }}
        className="fixed left-1/2 -translate-x-1/2 z-40 w-[min(calc(100%-24px),820px)]"
      >
        <div className="h-14 pl-5 pr-2 rounded-full bg-white text-[#0f1419] shadow-[0_12px_36px_rgba(0,0,0,0.2)] border border-black/8 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#c84b31] transition-transform duration-200 group-hover:scale-125" />
            <span className="font-display text-2xl leading-none tracking-tight text-[#0f1419]">
              TSUKIMI
            </span>
          </Link>

          {/* Center links (desktop) */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0f1419]/75"
          >
            {CENTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#c84b31] transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right pill controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setOpen(true)}
              aria-label={`Open order bag (${count} items)`}
              className="h-10 px-4 rounded-full bg-[#c84b31] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-[#0f1419] active:scale-95 transition-[background-color,transform] duration-150"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order</span>
              {count > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#e8f542] text-[#0f1419] text-[10px] font-black flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden h-10 w-10 rounded-full bg-[#0f1419]/8 text-[#0f1419] flex items-center justify-center active:scale-95 transition-transform duration-150"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Full navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/70 z-50"
            />
            <motion.aside
              key="nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE_EXPO }}
              aria-label="Full navigation menu"
              style={{
                paddingTop: "max(1.5rem, env(safe-area-inset-top, 0px))",
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 0px))",
              }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#0f1419] text-[#f6f1e7] z-50 flex flex-col justify-between px-7 overflow-y-auto overscroll-contain"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-dashed border-white/20">
                  <span className="font-display text-3xl text-[#e8a317]">TSUKIMI 月見</span>
                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="h-10 w-10 rounded-full bg-white/10 text-white flex items-center justify-center active:scale-95"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 space-y-1">
                  {DRAWER_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-baseline justify-between py-4 border-b border-dashed border-white/15 font-display text-4xl hover:text-[#e8a317] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="font-jp text-sm text-[#e8a317]/75">{link.jp}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-dashed border-white/20 text-sm text-white/70">
                <p className="font-bold text-[#e8f542]">Open Tue – Sun · Till Late</p>
                <p className="mt-1">Udagawacho Back Alley, Shibuya</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
