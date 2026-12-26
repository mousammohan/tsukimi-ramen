"use client";

import Link from "next/link";
import { RollText } from "@/components/motion/primitives";

export function Footer() {
  return (
    <footer className="bg-[var(--sumi)] text-[var(--washi)] pt-20 pb-10 px-[var(--gutter)] border-t border-white/10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-dashed border-white/20">
          <div className="md:col-span-5 space-y-5">
            <span className="inline-block font-jp text-sm tracking-[0.35em] text-[var(--yuzu)]">
              月見ラーメン · CRAFT RAMEN HOUSE
            </span>
            <p className="text-base text-[var(--washi)]/75 max-w-sm leading-relaxed">
              Slow-simmered 18-hour broths, Hokkaido wheat noodles milled daily, and late-night
              counter seats warmed by amber lanterns.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--yuzu)]">Pages</p>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-[var(--yuzu)]">
                  <RollText text="Home" />
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[var(--yuzu)]">
                  <RollText text="Full Menu" />
                </Link>
              </li>
              <li>
                <Link href="/story" className="hover:text-[var(--yuzu)]">
                  <RollText text="Craft & Story" />
                </Link>
              </li>
              <li>
                <Link href="/reserve" className="hover:text-[var(--yuzu)]">
                  <RollText text="Reservations" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--yuzu)]">Bowls</p>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/dishes/kuro-tonkotsu" className="hover:text-[var(--yuzu)]">
                  <RollText text="Kuro Tonkotsu" />
                </Link>
              </li>
              <li>
                <Link href="/dishes/tokyo-amber-shoyu" className="hover:text-[var(--yuzu)]">
                  <RollText text="Amber Shoyu" />
                </Link>
              </li>
              <li>
                <Link href="/dishes/hokkaido-spicy-miso" className="hover:text-[var(--yuzu)]">
                  <RollText text="Spicy Miso" />
                </Link>
              </li>
              <li>
                <Link href="/dishes/sesame-tantanmen" className="hover:text-[var(--yuzu)]">
                  <RollText text="Tantanmen" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm text-[var(--washi)]/75">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--yuzu)]">Visit</p>
            <p>Udagawacho Back Alley, Shibuya</p>
            <p>Tue – Sun · 11:30 AM – 10:30 PM</p>
            <p className="text-[var(--yuzu)] font-semibold">hello@tsukimiramen.example</p>
          </div>
        </div>

        {/* Giant editorial footer wordmark */}
        <div className="py-8 overflow-hidden select-none">
          <div className="font-display text-[clamp(4.5rem,17vw,16rem)] leading-[0.82] tracking-tight text-center text-[var(--yuzu)]">
            TSUKIMI
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--washi)]/55">
          <span>© 2026 TSUKIMI Ramen House. Concept & Next.js App Router prototype.</span>
          <span>Built with Next.js 15 · React 19 · Tailwind v4 · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
