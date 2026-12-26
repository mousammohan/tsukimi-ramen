"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Check, Flame, ArrowUpRight } from "lucide-react";
import { ShowcaseChapter } from "@/data/showcase";
import { DISHES, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO } from "@/components/motion/primitives";

function CalloutTag({
  label,
  side,
  topPct,
  progress,
  index,
  textColor,
}: {
  label: string;
  side: "left" | "right";
  topPct: number;
  progress: MotionValue<number>;
  index: number;
  textColor: string;
}) {
  const start = 0.4 + index * 0.05;
  const end = Math.min(start + 0.16, 0.9);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const lineScale = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [side === "left" ? -10 : 10, 0]);

  return (
    <motion.div
      style={{
        top: `${topPct}%`,
        opacity,
        x,
        color: textColor,
      }}
      className={`hidden md:flex items-center gap-2 absolute z-20 pointer-events-none ${
        side === "left" ? "left-0 flex-row" : "right-0 flex-row-reverse"
      }`}
    >
      <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
        {label}
      </span>
      <motion.span
        style={{
          scaleX: lineScale,
          transformOrigin: side === "left" ? "left center" : "right center",
          backgroundColor: textColor,
        }}
        className="h-[1.5px] w-10 lg:w-16 opacity-65"
      />
      <span
        style={{ backgroundColor: textColor }}
        className="w-1.5 h-1.5 rounded-full shrink-0"
      />
    </motion.div>
  );
}

export function ExplodedDishChapter({ chapter }: { chapter: ShowcaseChapter }) {
  const containerRef = useRef<HTMLElement>(null);
  const { addItem } = useOrderBag();
  const [added, setAdded] = useState(false);

  const dish = DISHES.find((d) => d.slug === chapter.dishSlug) ?? DISHES[0];

  // Single 1:1 scroll tracker — pure transform & opacity, zero blur/filter!
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Phase 1: Assembled bowl lifts slightly & dissolves out
  const assembledOpacity = useTransform(scrollYProgress, [0, 0.22, 0.44], [1, 1, 0]);
  const assembledScale = useTransform(scrollYProgress, [0, 0.44], [1, 0.88]);
  const assembledY = useTransform(scrollYProgress, [0, 0.44], [0, -28]);

  // Phase 2: Exploded ingredient layers rise into mid-air
  const explodedOpacity = useTransform(scrollYProgress, [0.22, 0.48, 1], [0, 1, 1]);
  const explodedScale = useTransform(scrollYProgress, [0.22, 0.56, 1], [0.84, 1, 1.03]);
  const explodedY = useTransform(scrollYProgress, [0.22, 0.56, 1], [36, 0, -8]);

  // Faint giant kanji expands softly behind exploded layers
  const kanjiOpacity = useTransform(scrollYProgress, [0.16, 0.52], [0.06, 0.16]);
  const kanjiScale = useTransform(scrollYProgress, [0.16, 0.85], [0.94, 1.05]);

  // Mobile ingredient chips fade in once exploded
  const chipsOpacity = useTransform(scrollYProgress, [0.46, 0.68], [0, 1]);
  const chipsY = useTransform(scrollYProgress, [0.46, 0.68], [10, 0]);

  function handleAdd() {
    addItem(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  }

  return (
    <section
      ref={containerRef}
      id={chapter.number === "01" ? "dishes" : undefined}
      style={{ backgroundColor: chapter.bg, color: chapter.text }}
      className="relative h-[180svh] md:h-[205vh]"
    >
      {/* Sticky full-screen stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
        {/* Giant faint background kanji */}
        <motion.div
          style={{
            opacity: kanjiOpacity,
            scale: kanjiScale,
            color: chapter.kanjiColor,
          }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-jp font-bold text-[clamp(8rem,26vw,26rem)] leading-none tracking-tight whitespace-nowrap"
        >
          {chapter.kanji}
        </motion.div>

        {/* Subtle badge top-right */}
        <div
          style={{
            backgroundColor: chapter.accentPillBg,
            color: chapter.accentPillText,
          }}
          className="hidden sm:flex items-center justify-center absolute top-24 right-[var(--gutter)] w-16 h-16 rounded-full text-[9px] font-extrabold uppercase tracking-wider text-center leading-tight p-2 z-20 -rotate-12 shadow-lg"
        >
          {chapter.badgeText}
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-[var(--gutter)] pt-16 md:pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
          {/* Left Editorial Copy & Order Controls */}
          <div className="md:col-span-5 space-y-3 sm:space-y-5 text-center md:text-left order-2 md:order-1">
            <p
              style={{ color: chapter.mutedText }}
              className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em]"
            >
              {chapter.eyebrow}
            </p>

            <h2 className="font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.92]">
              {chapter.headline}
            </h2>

            <p
              style={{ color: chapter.mutedText }}
              className="text-sm sm:text-base max-w-sm mx-auto md:mx-0 leading-relaxed hidden sm:block"
            >
              {chapter.description}
            </p>

            {/* Price, spice level & Add to order pill row */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
              <span className="h-11 px-4 rounded-full bg-white text-[#0f1419] font-extrabold text-sm inline-flex items-center shadow-md">
                {formatPrice(dish.price)}
              </span>

              <span
                aria-label={`Spice level ${chapter.spice} out of 3`}
                className="h-11 px-3.5 rounded-full bg-white/95 text-[#0f1419] inline-flex items-center gap-1 shadow-md"
              >
                {[1, 2, 3].map((n) => (
                  <Flame
                    key={n}
                    className={`w-4 h-4 ${
                      n <= chapter.spice
                        ? "text-[#c84b31] fill-[#c84b31]"
                        : "text-[#0f1419]/20"
                    }`}
                  />
                ))}
              </span>

              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.94 }}
                style={{
                  backgroundColor: added ? "#0f1419" : chapter.accentPillBg,
                  color: added ? "#e8f542" : chapter.accentPillText,
                }}
                className="h-11 min-w-[144px] px-5 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center justify-center gap-1.5 shadow-lg transition-colors duration-150"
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
                      <Check className="w-4 h-4" />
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
                      Add to order
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <Link
                href={`/dishes/${dish.slug}`}
                aria-label={`View ${dish.name} details`}
                className="h-11 w-11 rounded-full border border-current/35 inline-flex items-center justify-center opacity-85 hover:opacity-100 active:scale-95 transition-[opacity,transform] duration-150"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Scroll-Exploded Dish Visual Stage */}
          <div className="md:col-span-7 flex flex-col items-center justify-center order-1 md:order-2">
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] md:max-w-[580px] aspect-square flex items-center justify-center">
              {/* Desktop Pointer Lines & Ingredient Labels */}
              {chapter.callouts.map((c, i) => (
                <CalloutTag
                  key={c.label}
                  label={c.label}
                  side={c.side}
                  topPct={c.topPct}
                  progress={scrollYProgress}
                  index={i}
                  textColor={chapter.text}
                />
              ))}

              {/* Assembled Dish (scroll start) */}
              <motion.div
                style={{
                  opacity: assembledOpacity,
                  scale: assembledScale,
                  y: assembledY,
                }}
                className="relative w-[78%] sm:w-[76%] aspect-square rounded-full overflow-hidden shadow-[0_32px_70px_rgba(0,0,0,0.34)] will-change-transform"
              >
                <Image
                  src={chapter.assembledImg}
                  alt={dish.name}
                  fill
                  priority={chapter.number === "01"}
                  sizes="(max-width: 768px) 78vw, 440px"
                  className="object-cover"
                />
              </motion.div>

              {/* Exploded Floating Ingredient Layers (scroll exploded) */}
              <motion.div
                style={{
                  opacity: explodedOpacity,
                  scale: explodedScale,
                  y: explodedY,
                }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform"
              >
                <div className="relative w-[88%] sm:w-[82%] md:w-[76%] aspect-square rounded-[36px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
                  <Image
                    src={chapter.explodedImg}
                    alt={`${dish.name} exploded ingredients`}
                    fill
                    priority={chapter.number === "01"}
                    sizes="(max-width: 768px) 88vw, 480px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Compact mobile ingredient chips (visible on Android/iOS when exploded) */}
            <motion.div
              style={{ opacity: chipsOpacity, y: chipsY }}
              className="flex md:hidden flex-wrap justify-center gap-1.5 mt-3 max-w-xs"
            >
              {chapter.callouts.slice(0, 4).map((c) => (
                <span
                  key={c.label}
                  className="px-2.5 py-1 rounded-full bg-black/20 text-[10px] font-bold uppercase tracking-wider"
                >
                  {c.label}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom hairline scroll progress bar */}
        <motion.div
          style={{
            scaleX: scrollYProgress,
            transformOrigin: "0% 50%",
            backgroundColor: chapter.text,
          }}
          className="absolute bottom-0 left-0 right-0 h-[3px] opacity-35"
        />
      </div>
    </section>
  );
}
