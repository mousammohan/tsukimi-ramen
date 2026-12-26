"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ITEMS = [
  "18-HOUR BROTH",
  "月見",
  "HOKKAIDO WHEAT",
  "FIRE & TARE",
  "12 COUNTER SEATS",
  "TOKYO CRAFT",
];

export function PromoRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xTop = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const xBot = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden py-8 md:py-12 select-none"
    >
      <div className="-rotate-[1.6deg] bg-[var(--yuzu)] text-[var(--sumi)] py-3.5 shadow-xl">
        <motion.div
          style={{ x: xTop }}
          className="flex w-max items-center gap-8 font-display text-2xl sm:text-4xl tracking-tight whitespace-nowrap"
        >
          {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
            <span key={`t-${i}`} className="inline-flex items-center gap-8">
              <span className={item === "月見" ? "font-jp font-bold" : ""}>{item}</span>
              <span className="w-2 h-2 rounded-full bg-[var(--sumi)]" />
            </span>
          ))}
        </motion.div>
      </div>

      <div className="rotate-[1.4deg] bg-[var(--matcha)] text-[var(--yuzu)] py-3 -mt-2 shadow-lg">
        <motion.div
          style={{ x: xBot }}
          className="flex w-max items-center gap-8 font-display text-xl sm:text-3xl tracking-tight whitespace-nowrap"
        >
          {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
            <span key={`b-${i}`} className="inline-flex items-center gap-8">
              <span className={item === "月見" ? "font-jp font-bold" : ""}>{item}</span>
              <span className="text-[var(--washi)]/50">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
