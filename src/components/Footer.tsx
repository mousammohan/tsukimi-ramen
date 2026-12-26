"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#c84b31] text-[#f6f1e7] pt-14 pb-8 px-[var(--gutter)] overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8">
          <p className="text-base sm:text-lg font-bold max-w-xs leading-snug">
            Loud Tokyo craft ramen. Open late.
          </p>
          <nav className="flex flex-wrap items-center gap-6 text-xs font-extrabold uppercase tracking-[0.18em]">
            <Link href="/#dishes" className="hover:text-[#e8f542] transition-colors">
              Dishes
            </Link>
            <Link href="/#menu" className="hover:text-[#e8f542] transition-colors">
              Menu
            </Link>
            <Link href="/#visit" className="hover:text-[#e8f542] transition-colors">
              Visit
            </Link>
            <Link href="/story" className="hover:text-[#e8f542] transition-colors">
              Story
            </Link>
            <Link href="/reserve" className="hover:text-[#e8f542] transition-colors">
              Reserve
            </Link>
          </nav>
        </div>

        {/* Massive full-width brand wordmark */}
        <div className="overflow-hidden select-none py-2">
          <div className="font-display text-[clamp(4.5rem,18vw,17rem)] leading-[0.82] tracking-tight text-center text-white">
            TSUKIMI
          </div>
        </div>

        <div className="pt-6 mt-4 border-t border-white/25 flex flex-wrap items-center justify-between gap-4 text-xs text-white/80 font-medium">
          <span>© 2026 TSUKIMI Ramen House · Prototype built with Next.js 15 &amp; Motion</span>
          <span>Udagawacho Back Alley, Shibuya · hello@tsukimiramen.example</span>
        </div>
      </div>
    </footer>
  );
}
