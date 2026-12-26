"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Check, Flame, Clock, ArrowUpRight } from "lucide-react";
import { DISHES, DishCategory, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO, SplitHeading } from "@/components/motion/primitives";

const CATEGORIES: ("All" | DishCategory)[] = [
  "All",
  "Tonkotsu",
  "Shoyu",
  "Miso",
  "Spicy",
  "Sides",
];

export default function MenuPage() {
  const [selected, setSelected] = useState<"All" | DishCategory>("All");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const { addItem } = useOrderBag();

  function handleAdd(dish: (typeof DISHES)[number]) {
    addItem(dish);
    setAddedSlug(dish.slug);
    setTimeout(() => setAddedSlug((s) => (s === dish.slug ? null : s)), 1100);
  }

  const filtered =
    selected === "All"
      ? DISHES
      : DISHES.filter((d) => d.category === selected);

  return (
    <div className="pt-32 pb-24 px-[var(--gutter)] bg-[var(--sumi)] min-h-screen">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <span className="font-jp text-sm tracking-[0.28em] text-[var(--yuzu)] block mb-3">
              お品書き · FULL MENU
            </span>
            <SplitHeading
              as="h1"
              text="Craft Bowls & Small Plates"
              className="text-[clamp(3rem,7vw,6.4rem)] text-[var(--washi)]"
            />
          </div>
          <p className="text-base text-[var(--washi)]/75 max-w-sm leading-relaxed">
            Filter by broth style. Click any bowl for full tasting notes, simmer time, and pairing
            suggestions.
          </p>
        </div>

        {/* Framer Motion layoutId category tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-12 border-b border-dashed border-white/15"
        >
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`relative px-5 h-11 rounded-full text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  active
                    ? "text-[var(--sumi)]"
                    : "text-[var(--washi)]/75 hover:text-[var(--yuzu)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--yuzu)] -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Animated filtered dish grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((dish) => (
              <motion.article
                key={dish.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.35, ease: EASE_EXPO }}
                className="group rounded-[28px] bg-[var(--washi)] text-[var(--sumi)] p-6 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <Link
                    href={`/dishes/${dish.slug}`}
                    className="relative aspect-square w-full block mb-5"
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--washi-warm)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[8deg] group-hover:scale-105">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 380px"
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute top-2 right-2 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] text-xs font-jp font-bold px-3 py-1">
                      {dish.kanji}
                    </span>
                  </Link>

                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/dishes/${dish.slug}`}
                      className="inline-flex items-center gap-1 font-display text-3xl text-[var(--sumi)] group-hover:text-[var(--persimmon)] transition-colors"
                    >
                      {dish.name}
                      <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    <span className="font-display text-2xl text-[var(--matcha)] shrink-0">
                      {formatPrice(dish.price)}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                    {dish.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-[var(--sumi)]/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs font-bold text-[var(--matcha)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {dish.simmerHours > 0 ? `${dish.simmerHours}h` : "Fresh"}
                    </span>
                    {dish.spice > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[var(--persimmon)]">
                        <Flame className="w-3.5 h-3.5" />
                        {dish.spice}/5
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleAdd(dish)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full h-10 min-w-[88px] px-4 text-xs font-bold uppercase tracking-wider active:scale-95 transition-[background-color,color,transform] duration-150 ${
                      addedSlug === dish.slug
                        ? "bg-[var(--matcha)] text-[var(--yuzu)]"
                        : "bg-[var(--sumi)] text-[var(--yuzu)] hover:bg-[var(--persimmon)] hover:text-[var(--washi)]"
                    }`}
                  >
                    {addedSlug === dish.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
