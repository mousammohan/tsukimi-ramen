"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Check, ArrowUpRight, Flame, Clock } from "lucide-react";
import { DISHES, Dish, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO, MagneticSticker, Reveal, SplitHeading } from "@/components/motion/primitives";

function AddBowlButton({ dish }: { dish: Dish }) {
  const { addItem } = useOrderBag();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  }

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.94 }}
      aria-label={`Add ${dish.name} to bowl`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full h-10 min-w-[88px] px-4 text-xs font-bold uppercase tracking-wider transition-[background-color,color] duration-150 ${
        added
          ? "bg-[var(--matcha)] text-[var(--yuzu)]"
          : "bg-[var(--sumi)] text-[var(--yuzu)] hover:bg-[var(--persimmon)] hover:text-[var(--washi)]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14, ease: EASE_EXPO }}
            className="inline-flex items-center gap-1"
          >
            <Check className="w-3.5 h-3.5" />
            Added
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14, ease: EASE_EXPO }}
            className="inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function MenuPreview() {
  const featured = DISHES.filter((d) => d.featured);

  return (
    <section className="px-[var(--gutter)] my-12 md:my-20">
      <div className="panel max-w-[1360px] mx-auto bg-[var(--washi)] text-[var(--sumi)] px-6 sm:px-10 md:px-16 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <span className="font-jp text-sm tracking-[0.25em] text-[var(--persimmon)] font-semibold block mb-3">
              定番のラーメン · SIGNATURE BOWLS
            </span>
            <SplitHeading
              text="Four Bowls Built From Scratch"
              className="text-[clamp(2.8rem,6.5vw,6rem)] text-[var(--sumi)] max-w-[14ch]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="text-base md:text-lg text-[var(--ink-muted)] max-w-sm leading-relaxed">
              Every bowl pairs a house-simmered broth with aged tare and noodles milled before
              sunrise.
            </p>
          </Reveal>
        </div>

        {/* Clean staggered 2×2 editorial grid (zero CSS/JS transform fighting!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((dish, i) => (
            <motion.article
              key={dish.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE_EXPO }}
              className={i % 2 === 1 ? "md:mt-10" : ""}
            >
              <div className="group h-full rounded-[28px] bg-[var(--washi-warm)] border border-[var(--sumi)]/8 p-6 sm:p-8 flex flex-col justify-between transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--persimmon)]/35">
                <Link
                  href={`/dishes/${dish.slug}`}
                  className="relative aspect-square w-full max-w-[330px] mx-auto mb-6 block"
                >
                  {/* Zero-blur radial-gradient halo on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full opacity-0 scale-95 transition-[opacity,transform] duration-400 group-hover:opacity-100 group-hover:scale-100"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(232,163,23,0.28) 0%, transparent 68%)",
                    }}
                  />
                  <div className="relative w-full h-full rounded-full overflow-hidden shadow-lg ring-1 ring-[var(--sumi)]/10 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[12deg] group-hover:scale-[1.05]">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 768px) 80vw, 330px"
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute top-2 right-2 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] text-xs font-bold px-3 py-1 font-jp transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-6">
                    {dish.kanji}
                  </span>
                </Link>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/dishes/${dish.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-3xl sm:text-4xl text-[var(--sumi)] group-hover:text-[var(--persimmon)] transition-colors duration-200"
                    >
                      {dish.name}
                      <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-[opacity,transform] duration-200" />
                    </Link>
                    <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-1.5 max-w-xs">
                      {dish.shortDesc}
                    </p>
                  </div>
                  <span className="font-display text-3xl text-[var(--matcha)] shrink-0">
                    {formatPrice(dish.price)}
                  </span>
                </div>

                {/* Richness & Heat micro-bars */}
                <div className="mt-5 flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider text-[var(--matcha)]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {dish.simmerHours}h
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    Richness
                    <span className="inline-flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`w-2 h-1.5 rounded-full ${
                            n <= dish.richness ? "bg-[var(--yuzu)]" : "bg-[var(--sumi)]/15"
                          }`}
                        />
                      ))}
                    </span>
                  </span>
                  {dish.spice > 0 && (
                    <span className="inline-flex items-center gap-0.5 text-[var(--persimmon)]">
                      <Flame className="w-3.5 h-3.5" />
                      {dish.spice}/5
                    </span>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-dashed border-[var(--sumi)]/15 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    {dish.category}
                  </span>
                  <AddBowlButton dish={dish} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 md:mt-24 flex justify-center">
          <MagneticSticker
            href="/menu"
            rotate={-4}
            className="bg-[var(--sumi)] text-[var(--yuzu)] hover:bg-[var(--persimmon)] hover:text-[var(--washi)]"
          >
            See Full Menu
          </MagneticSticker>
        </div>
      </div>
    </section>
  );
}
