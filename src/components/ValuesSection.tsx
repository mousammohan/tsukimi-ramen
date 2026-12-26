"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { VALUES } from "@/data/menu";
import { EASE_EXPO, MagneticSticker, SplitHeading } from "@/components/motion/primitives";

export function ValuesSection() {
  return (
    <section className="px-[var(--gutter)] my-12 md:my-20">
      <div className="panel max-w-[1360px] mx-auto bg-[var(--persimmon)] text-[var(--washi)] px-6 sm:px-10 md:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial headline */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="font-jp text-sm tracking-[0.25em] text-[var(--yuzu-bright)] block">
              哲学 · OUR CRAFT
            </span>
            <SplitHeading
              text="Why Every Bowl Takes Two Days"
              className="text-[clamp(2.8rem,5.5vw,5.2rem)] text-[var(--washi)]"
            />
            <p className="text-base md:text-lg text-[var(--washi)]/85 max-w-sm leading-relaxed">
              Great ramen is quiet obsession. Four steps repeated every single morning before the
              noren curtain rises.
            </p>
            <div className="pt-4">
              <MagneticSticker
                href="/story"
                rotate={-5}
                className="bg-[var(--yuzu)] text-[var(--sumi)] hover:bg-[var(--washi)]"
              >
                Read Our Story
              </MagneticSticker>
            </div>
          </div>

          {/* Right numbered pill rows with overlapping rotating dish thumbnails */}
          <ol className="lg:col-span-7 space-y-5">
            {VALUES.map((val, i) => (
              <motion.li
                key={val.number}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_EXPO }}
                className="group relative flex items-center gap-5 sm:gap-7 rounded-[36px] border-2 sm:border-[3px] border-[var(--washi)]/85 bg-[var(--persimmon)] p-4 sm:p-5 sm:pl-6 transition-colors duration-300 hover:bg-[var(--sumi)] hover:border-[var(--yuzu)]"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 bg-[var(--washi)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[20deg] group-hover:scale-105">
                  <Image
                    src={val.image}
                    alt={val.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-display text-xl text-[var(--yuzu-bright)]">
                      {val.number}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[var(--washi)]">
                      {val.title}
                    </h3>
                    <span className="font-jp text-xs text-[var(--washi)]/65 hidden sm:inline">
                      {val.kanji}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--washi)]/85 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
