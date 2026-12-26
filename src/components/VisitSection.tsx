"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";

export function VisitSection() {
  return (
    <section
      id="visit"
      className="bg-[#e8f542] text-[#0f1419] py-20 md:py-28 px-[var(--gutter)] scroll-mt-12 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left bold callout */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.86] text-[#0f1419]">
            Pull up.
          </h2>
          <p className="text-lg sm:text-xl font-medium text-[#0f1419]/80 max-w-sm leading-snug">
            Walk-ins welcome. Twelve counter seats go fast after midnight.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/reserve"
              className="h-14 px-8 rounded-full bg-[#c84b31] text-[#f6f1e7] font-extrabold uppercase text-sm tracking-wider inline-flex items-center gap-2 shadow-lg hover:bg-[#0f1419] active:scale-95 transition-[background-color,transform] duration-150"
            >
              Book a table
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="h-14 w-14 rounded-full border-2 border-dashed border-[#0f1419]/40 flex items-center justify-center font-jp font-bold text-sm">
              月見
            </span>
          </div>
        </div>

        {/* Right Location & Overlapping Hours cards */}
        <div className="lg:col-span-6 relative space-y-4 lg:space-y-0 lg:pb-24">
          <div className="rounded-[28px] bg-white text-[#0f1419] p-7 sm:p-8 shadow-xl max-w-md lg:ml-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#c84b31] mb-3">
              <MapPin className="w-3.5 h-3.5" />
              Location
            </span>
            <p className="font-display text-3xl sm:text-4xl leading-tight">
              Udagawacho Back Alley
            </p>
            <p className="text-base text-[#5c574f] mt-1">
              Shibuya-ku, Tokyo · 2 min from West Exit
            </p>
            <div className="flex flex-wrap gap-2.5 mt-5">
              <Link
                href="/story"
                className="h-10 px-5 rounded-full bg-[#0f1419] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center hover:bg-[#c84b31] transition-colors"
              >
                Our Story
              </Link>
              <Link
                href="/reserve"
                className="h-10 px-5 rounded-full border border-[#0f1419]/25 text-[#0f1419] text-xs font-bold uppercase tracking-wider inline-flex items-center hover:border-[#0f1419] transition-colors"
              >
                Reserve
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] bg-[#0f1419] text-[#f6f1e7] p-7 sm:p-8 shadow-2xl max-w-sm lg:ml-8 lg:-mt-8 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#e8f542] mb-4">
              <Clock className="w-3.5 h-3.5" />
              Hours
            </span>
            <ul className="space-y-3 text-sm sm:text-base font-semibold">
              <li className="flex justify-between gap-6 border-b border-dashed border-white/15 pb-2">
                <span className="text-white/65">Tue – Thu</span>
                <span>12pm – 1am</span>
              </li>
              <li className="flex justify-between gap-6 border-b border-dashed border-white/15 pb-2">
                <span className="text-white/65">Fri – Sat</span>
                <span>12pm – 3am</span>
              </li>
              <li className="flex justify-between gap-6">
                <span className="text-white/65">Sun</span>
                <span>12pm – 11pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
