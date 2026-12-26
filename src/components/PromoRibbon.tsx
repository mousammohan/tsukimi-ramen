"use client";

const TOP_ITEMS = [
  "FREE REFILLS ON CHILI RAYU",
  "18-HOUR BROTH ONLY",
  "TOKYO CRAFT RAMEN",
];

const BOT_ITEMS = [
  "BRING YOUR SQUAD",
  "MIDNIGHT NOODLES",
  "12 COUNTER SEATS",
];

export function PromoRibbon() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden bg-[var(--washi)] py-8 md:py-10 select-none"
    >
      {/* Pure CSS GPU compositor marquees — zero JS per frame on Android! */}
      <div className="-rotate-[1.6deg] bg-[#e8f542] text-[#0f1419] py-3.5 shadow-md overflow-hidden">
        <div className="stripe-left items-center gap-8 font-display text-2xl sm:text-4xl tracking-tight whitespace-nowrap">
          {[...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS].map((item, i) => (
            <span key={`t-${i}`} className="inline-flex items-center gap-8 pr-8">
              <span>{item}</span>
              <span className="text-lg">★</span>
            </span>
          ))}
        </div>
      </div>

      <div className="rotate-[1.4deg] bg-[#c84b31] text-[#f6f1e7] py-3 -mt-2 shadow-md overflow-hidden">
        <div className="stripe-right items-center gap-8 font-display text-xl sm:text-3xl tracking-tight whitespace-nowrap">
          {[...BOT_ITEMS, ...BOT_ITEMS, ...BOT_ITEMS, ...BOT_ITEMS].map((item, i) => (
            <span key={`b-${i}`} className="inline-flex items-center gap-8 pr-8">
              <span>{item}</span>
              <span className="text-base text-[#e8f542]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
