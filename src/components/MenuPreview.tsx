"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { DISHES, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO, MagneticSticker, Reveal, SplitHeading } from "@/components/motion/primitives";

export function MenuPreview() {
  const { addItem } = useOrderBag();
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
          <Reveal delay={0.15}>
            <p className="text-base md:text-lg text-[var(--ink-muted)] max-w-sm leading-relaxed">
              Every bowl pairs a house-simmered broth with aged tare and noodles milled before
              sunrise.
            </p>
          </Reveal>
        </div>

        {/* Staggered 2×2 editorial grid inspired by ko-res */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((dish, i) => (
            <motion.article
              key={dish.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: EASE_EXPO }}
              className={`group rounded-[28px] bg-[var(--washi-warm)] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                i % 2 === 1 ? "md:translate-y-10" : ""
              }`}
            >
              <Link
                href={`/dishes/${dish.slug}`}
                className="relative aspect-square w-full max-w-[340px] mx-auto mb-6 block"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[10deg] group-hover:scale-105">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 768px) 80vw, 340px"
                    className="object-cover"
                  />
                </div>
                <span className="absolute top-2 right-2 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] text-xs font-bold px-3 py-1 font-jp">
                  {dish.kanji}
                </span>
              </Link>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/dishes/${dish.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-3xl sm:text-4xl text-[var(--sumi)] group-hover:text-[var(--persimmon)] transition-colors"
                  >
                    {dish.name}
                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-[background-color,color,transform] duration-200" />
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
                <button
                  onClick={() => addItem(dish)}
                  aria-label={`Add ${dish.name} to bowl`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] h-10 px-4 text-xs font-bold uppercase tracking-wider hover:bg-[var(--persimmon)] hover:text-[var(--washi)] active:scale-95 transition-[background-color,color,transform] duration-200"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 md:mt-28 flex justify-center">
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
