"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Check, ArrowUpRight } from "lucide-react";
import { DISHES, DishCategory, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO } from "@/components/motion/primitives";

const CATEGORIES: ("All" | DishCategory)[] = [
  "All",
  "Tonkotsu",
  "Shoyu",
  "Miso",
  "Spicy",
  "Sides",
];

const CARD_THEMES: Record<string, { bg: string; text: string }> = {
  "kuro-tonkotsu": { bg: "#c84b31", text: "#f6f1e7" },
  "tokyo-amber-shoyu": { bg: "#e8a317", text: "#0f1419" },
  "hokkaido-spicy-miso": { bg: "#1e3a2f", text: "#f6f1e7" },
  "sesame-tantanmen": { bg: "#e9d8d0", text: "#0f1419" },
  "crispy-pork-gyoza": { bg: "#0f1419", text: "#f6f1e7" },
};

export function MenuSection() {
  const [selected, setSelected] = useState<"All" | DishCategory>("All");
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const { addItem } = useOrderBag();

  const filtered =
    selected === "All" ? DISHES : DISHES.filter((d) => d.category === selected);

  function handleAdd(dish: (typeof DISHES)[number]) {
    addItem(dish);
    setAddedSlug(dish.slug);
    setTimeout(() => setAddedSlug((s) => (s === dish.slug ? null : s)), 1100);
  }

  return (
    <section
      id="menu"
      className="bg-[var(--washi)] text-[var(--sumi)] py-20 md:py-28 px-[var(--gutter)] scroll-mt-12"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.88] text-[var(--sumi)]">
            The whole menu
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-xs leading-relaxed">
            Everything’s made to order. Broths simmered 18 hours, noodles cut daily.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-[var(--sumi)]/12">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                className={`relative px-5 h-10 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  active
                    ? "text-[var(--washi)]"
                    : "text-[var(--sumi)]/70 hover:text-[var(--sumi)] bg-[var(--washi-warm)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="home-menu-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--sumi)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Bold Color-Blocked Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((dish) => {
              const cardTheme = CARD_THEMES[dish.slug] ?? {
                bg: "#1e3a2f",
                text: "#f6f1e7",
              };
              const isAdded = addedSlug === dish.slug;

              return (
                <motion.article
                  key={dish.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  className="group rounded-[30px] overflow-hidden bg-white border border-[var(--sumi)]/10 flex flex-col justify-between shadow-sm"
                >
                  {/* Top colored showcase frame */}
                  <Link
                    href={`/dishes/${dish.slug}`}
                    style={{ backgroundColor: cardTheme.bg, color: cardTheme.text }}
                    className="relative aspect-[4/3] w-full flex items-center justify-center p-6 overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none font-jp font-bold text-7xl opacity-15 absolute top-3 left-4"
                    >
                      {dish.kanji.slice(0, 1)}
                    </span>
                    <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-6">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute top-4 right-4 h-9 px-3.5 rounded-full bg-white text-[#0f1419] font-extrabold text-sm inline-flex items-center shadow-md">
                      {formatPrice(dish.price)}
                    </span>
                  </Link>

                  {/* Bottom clean white info footer */}
                  <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                    <div>
                      <Link
                        href={`/dishes/${dish.slug}`}
                        className="inline-flex items-center gap-1 font-display text-3xl text-[var(--sumi)] group-hover:text-[var(--persimmon)] transition-colors"
                      >
                        {dish.name}
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                      <p className="text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                        {dish.shortDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[var(--sumi)]/10">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                        {dish.category}
                      </span>
                      <button
                        onClick={() => handleAdd(dish)}
                        className={`h-10 min-w-[116px] px-4 rounded-full text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 active:scale-95 transition-[background-color,color,transform] duration-150 ${
                          isAdded
                            ? "bg-[var(--matcha)] text-[var(--yuzu)]"
                            : "bg-[var(--sumi)] text-[var(--washi)] hover:bg-[var(--persimmon)]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            Add to order
                            <Plus className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
