"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO, RollText } from "@/components/motion/primitives";

const NAV_LINKS = [
  { href: "/", label: "Home", jp: "ホーム" },
  { href: "/menu", label: "Menu", jp: "お品書き" },
  { href: "/story", label: "Craft & Story", jp: "こだわり" },
  { href: "/reserve", label: "Reserve", jp: "ご予約" },
];

const DRAWER_SECONDARY = [
  { href: "/dishes/kuro-tonkotsu", label: "Kuro Tonkotsu" },
  { href: "/dishes/tokyo-amber-shoyu", label: "Tokyo Amber Shoyu" },
  { href: "/dishes/hokkaido-spicy-miso", label: "Hokkaido Spicy Miso" },
  { href: "/dishes/sesame-tantanmen", label: "Sesame Tantanmen" },
  { href: "/dishes/crispy-pork-gyoza", label: "Crispy Gyoza" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count, setOpen } = useOrderBag();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-[var(--sumi)]/90 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-[var(--gutter)] h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <span className="w-9 h-9 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] font-jp font-bold text-sm flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
              月
            </span>
            <span className="font-display text-3xl md:text-4xl text-[var(--yuzu)] tracking-tight leading-none">
              TSUKIMI
            </span>
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm uppercase font-bold tracking-wider transition-colors ${
                    active ? "text-[var(--yuzu)]" : "text-[var(--washi)] hover:text-[var(--yuzu)]"
                  }`}
                >
                  <RollText text={link.label} />
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[var(--yuzu)] rounded-full"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              aria-label={`Open order bag (${count} items)`}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-white/25 text-[var(--washi)] hover:bg-[var(--yuzu)] hover:text-[var(--sumi)] hover:border-[var(--yuzu)] active:scale-95 transition-[background-color,color,border-color,transform] duration-200 text-sm font-bold uppercase tracking-wider"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bowl</span>
              <span className="w-5 h-5 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] text-xs font-extrabold flex items-center justify-center">
                {count}
              </span>
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] hover:bg-[var(--washi)] active:scale-95 transition-[background-color,color,border-color,transform] duration-200 text-sm font-bold uppercase tracking-wider"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-height ko-res-inspired dashed navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.aside
              key="nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.48, ease: EASE_EXPO }}
              aria-label="Full navigation menu"
              style={{
                paddingTop: "max(2rem, env(safe-area-inset-top, 0px))",
                paddingBottom: "max(2rem, env(safe-area-inset-bottom, 0px))",
              }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[580px] bg-[var(--matcha)] text-[var(--washi)] z-50 flex flex-col justify-between px-8 md:px-12 overflow-y-auto overscroll-contain"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-dashed border-white/25">
                  <span className="font-display text-3xl text-[var(--yuzu)]">TSUKIMI 月見</span>
                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="h-10 px-4 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] font-bold uppercase text-xs tracking-wider inline-flex items-center gap-1.5 hover:bg-[var(--washi)] transition-colors"
                  >
                    Close <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 mt-8">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--yuzu)] mb-4 font-bold">
                      Navigate
                    </p>
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-baseline justify-between py-3 border-b border-dashed border-white/25 font-display text-4xl hover:text-[var(--yuzu)] transition-colors duration-200"
                      >
                        <span>{link.label}</span>
                        <span className="font-jp text-sm text-[var(--yuzu)]/80">{link.jp}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-2 mt-8 sm:mt-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--yuzu)] mb-4 font-bold">
                      Signature Bowls
                    </p>
                    {DRAWER_SECONDARY.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block py-3 border-b border-dashed border-white/25 font-display text-2xl hover:text-[var(--yuzu)] transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-10 border-t border-dashed border-white/25 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--washi)]/80">
                <div>
                  <p className="font-bold text-[var(--yuzu)]">Open Tue – Sun</p>
                  <p>11:30 AM – 10:30 PM · Shibuya Alley</p>
                </div>
                <Link
                  href="/reserve"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--yuzu)] text-[var(--sumi)] px-6 h-11 font-bold uppercase text-xs tracking-wider hover:bg-[var(--washi)] transition-colors"
                >
                  Book a Seat
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
