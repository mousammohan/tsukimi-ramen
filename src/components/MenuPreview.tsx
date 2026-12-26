"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Plus, Check, ArrowUpRight } from "lucide-react";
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
      className={`inline-flex items-center justify-center gap-1.5 rounded-full h-10 min-w-[84px] px-4 text-xs font-bold uppercase tracking-wider transition-[background-color,color] duration-200 ${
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
            transition={{ duration: 0.16, ease: EASE_EXPO }}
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
            transition={{ duration: 0.16, ease: EASE_EXPO }}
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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Opposite subtle column drift on scroll
  const leftColY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-12, 24]);

  return (
    <section ref={sectionRef} className="px-[var(--gutter)] my-12 md:my-20">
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
          <Reveal delay={0.12}>
            <p className="text-base md:text-lg text-[var(--ink-muted)] max-w-sm leading-relaxed">
              Every bowl pairs a house-simmered broth with aged tare and noodles milled before
              sunrise.
            </p>
          </Reveal>
        </div>

        {/* Staggered 2×2 editorial grid with subtle scroll-linked drift */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((dish, i) => (
            <motion.article
              key={dish.slug}
              style={{ y: i % 2 === 0 ? leftColY : rightColY }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, delay: i * 0.06, ease: EASE_EXPO }}
              className={`group rounded-[28px] bg-[var(--washi-warm)] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 ${
                i % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <Link
                href={`/dishes/${dish.slug}`}
                className="relative aspect-square w-full max-w-[340px] mx-auto mb-6 block"
              >
                {/* Soft hover halo behind bowl */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[var(--yuzu)]/20 blur-2xl opacity-0 scale-90 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-hover:scale-105"
                />
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-lg transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[14deg] group-hover:scale-[1.06]">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 768px) 80vw, 340px"
                    className="object-cover"
                  />
                </div>
                <span className="absolute top-2 right-2 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] text-xs font-bold px-3 py-1 font-jp transition-transform duration-300 group-hover:rotate-6">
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

              <div className="mt-6 pt-5 border-t border-dashed border-[var(--sumi)]/15 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--matcha)]">
                  {dish.simmerHours > 0 ? `${dish.simmerHours}h Simmer` : "Made Fresh"} ·{" "}
                  {dish.category}
                </span>
                <AddBowlButton dish={dish} />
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
