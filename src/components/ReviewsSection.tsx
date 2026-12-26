"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { REVIEWS } from "@/data/menu";
import { EASE_EXPO, SplitHeading } from "@/components/motion/primitives";

export function ReviewsSection() {
  return (
    <section className="px-[var(--gutter)] my-12 md:my-24">
      <div className="max-w-[1360px] mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <span className="font-jp text-sm tracking-[0.25em] text-[var(--yuzu)] block mb-3">
            お客様の声 · WORD AT THE COUNTER
          </span>
          <SplitHeading
            text="Slurped. Remembered."
            className="text-[clamp(2.8rem,6.5vw,6rem)] text-[var(--yuzu)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          {REVIEWS.map((review, i) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: EASE_EXPO }}
              className={`rounded-[32px] bg-[var(--washi)] text-[var(--sumi)] p-4 ${
                i === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <div
                style={{ backgroundColor: review.bg }}
                className="rounded-[24px] p-6 flex flex-col items-center justify-center relative overflow-hidden"
              >
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl ring-2 ring-white/20">
                  <Image
                    src={review.image}
                    alt={review.dish}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <span className="mt-4 text-xs uppercase font-bold tracking-widest text-[var(--yuzu)]">
                  {review.dish}
                </span>
              </div>
              <blockquote className="font-display text-2xl sm:text-3xl leading-[1.05] text-[var(--sumi)] px-3 pt-5 pb-3">
                “{review.quote}”
              </blockquote>
              <figcaption className="px-3 pb-3 text-right text-sm text-[var(--ink-muted)] font-semibold">
                — {review.author}, {review.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
