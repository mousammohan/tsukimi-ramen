"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Check } from "lucide-react";
import { DISHES, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { EASE_EXPO, SplitHeading } from "@/components/motion/primitives";

export function DishWheel() {
  const [[activeIndex, direction], setActive] = useState<[number, number]>([0, 1]);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const { addItem } = useOrderBag();
  const count = DISHES.length;
  const stepAngle = 360 / count;
  const activeDish = DISHES[activeIndex];
  const wheelRotation = -activeIndex * stepAngle;

  function handleAddActive() {
    addItem(activeDish);
    setAddedSlug(activeDish.slug);
    setTimeout(() => setAddedSlug((s) => (s === activeDish.slug ? null : s)), 1100);
  }

  function next() {
    setActive(([i]) => [(i + 1) % count, 1]);
  }

  function prev() {
    setActive(([i]) => [(i - 1 + count) % count, -1]);
  }

  function selectAt(i: number) {
    setActive(([curr]) => [i, i >= curr ? 1 : -1]);
  }

  return (
    <section className="px-[var(--gutter)] my-12 md:my-20">
      <div className="panel max-w-[1360px] mx-auto bg-[var(--sakura)] text-[var(--sumi)] px-6 sm:px-10 md:px-16 py-16 md:py-24 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interactive Rotating Dish Wheel (inspired by ko-res .wheel) */}
          <div className="lg:col-span-6 flex items-center justify-center touch-pan-y">
            <div className="relative w-[min(86vw,440px)] aspect-square">
              {/* Outer decorative dashed orbit */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[var(--sumi)]/25"
              />

              {/* Rotating ring of bowl thumbnails */}
              <motion.div
                animate={{ rotate: wheelRotation }}
                transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1 }}
                className="relative w-full h-full"
              >
                {DISHES.map((dish, i) => {
                  const angleDeg = i * stepAngle - 90;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const radiusPct = 38;
                  const cx = 50 + radiusPct * Math.cos(angleRad);
                  const cy = 50 + radiusPct * Math.sin(angleRad);
                  const isActive = i === activeIndex;

                  return (
                    <button
                      key={dish.slug}
                      onClick={() => selectAt(i)}
                      aria-label={`Select ${dish.name}`}
                      style={{
                        left: `${cx}%`,
                        top: `${cy}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      <motion.div
                        animate={{
                          rotate: -wheelRotation,
                          scale: isActive ? 1.28 : 0.88,
                          opacity: isActive ? 1 : 0.72,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[var(--washi)] shadow-lg ${
                          isActive
                            ? "ring-4 ring-[var(--persimmon)] shadow-2xl"
                            : "ring-2 ring-[var(--sumi)]/15 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={dish.image}
                          alt={dish.name}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      </motion.div>
                    </button>
                  );
                })}
              </motion.div>

              {/* Center active badge */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] flex flex-col items-center justify-center shadow-xl">
                <span className="font-display text-2xl leading-none">
                  0{activeIndex + 1}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[var(--washi)]/70 mt-1">
                  / 0{count}
                </span>
              </div>
            </div>
          </div>

          {/* Right active dish info panel */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <span className="font-jp text-sm tracking-[0.25em] text-[var(--persimmon)] font-semibold block">
              回転台 · SPIN THE COUNTER
            </span>
            <SplitHeading
              text="Pick Tonight's Bowl"
              className="text-[clamp(2.6rem,5vw,4.8rem)] text-[var(--sumi)]"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeDish.slug}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 22 : -22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -22 : 22 }}
                transition={{ duration: 0.28, ease: EASE_EXPO }}
                className="space-y-4 pt-2"
              >
                <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-3">
                  <h3 className="font-display text-3xl sm:text-4xl text-[var(--sumi)]">
                    {activeDish.name}
                  </h3>
                  <span className="font-jp text-lg text-[var(--persimmon)]">
                    {activeDish.kanji}
                  </span>
                  <span className="font-display text-3xl text-[var(--matcha)]">
                    {formatPrice(activeDish.price)}
                  </span>
                </div>
                <p className="text-base text-[var(--sumi)]/80 max-w-md mx-auto lg:mx-0 leading-relaxed">
                  {activeDish.shortDesc}
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                  <button
                    onClick={handleAddActive}
                    className={`h-12 min-w-[190px] px-7 rounded-full font-bold uppercase text-xs tracking-wider inline-flex items-center justify-center gap-1.5 active:scale-95 transition-[background-color,color,transform] duration-200 ${
                      addedSlug === activeDish.slug
                        ? "bg-[var(--matcha)] text-[var(--yuzu)]"
                        : "bg-[var(--sumi)] text-[var(--yuzu)] hover:bg-[var(--persimmon)] hover:text-[var(--washi)]"
                    }`}
                  >
                    {addedSlug === activeDish.slug ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Bowl
                      </>
                    ) : (
                      <>Add to Bowl — {formatPrice(activeDish.price)}</>
                    )}
                  </button>
                  <Link
                    href={`/dishes/${activeDish.slug}`}
                    className="h-12 px-6 rounded-full border border-[var(--sumi)]/40 text-[var(--sumi)] font-bold uppercase text-xs tracking-wider inline-flex items-center gap-1.5 hover:bg-[var(--sumi)] hover:text-[var(--washi)] transition-colors"
                  >
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
              <button
                onClick={prev}
                aria-label="Previous dish"
                className="w-12 h-12 rounded-full border border-[var(--sumi)]/30 flex items-center justify-center hover:bg-[var(--sumi)] hover:text-[var(--yuzu)] active:scale-95 transition-[background-color,color,border-color,transform] duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next dish"
                className="w-12 h-12 rounded-full border border-[var(--sumi)]/30 flex items-center justify-center hover:bg-[var(--sumi)] hover:text-[var(--yuzu)] active:scale-95 transition-[background-color,color,border-color,transform] duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
