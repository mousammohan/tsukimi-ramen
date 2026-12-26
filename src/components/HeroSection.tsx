"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { EASE_EXPO, MagneticSticker } from "@/components/motion/primitives";
import { asset } from "@/lib/asset";

const MARQUEE_WORDS = ["TSUKIMI", "月見", "RAMEN", "18H BROTH", "TOKYO", "CRAFT"];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  // Scroll-scrubbed momentum parallax for bowl & marquee stripes
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const bowlY = useTransform(smoothScroll, [0, 1], [0, 120]);
  const bowlScale = useTransform(smoothScroll, [0, 1], [1, 1.1]);
  const bowlRotate = useTransform(smoothScroll, [0, 1], [0, 22]);
  const stripesY = useTransform(smoothScroll, [0, 1], [0, -80]);
  const sealRotate = useTransform(smoothScroll, [0, 1], [0, 140]);

  // Subtle spring-damped pointer drift (mouse only, zero React re-renders)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(pointerX, { stiffness: 120, damping: 18, mass: 0.5 });
  const driftY = useSpring(pointerY, { stiffness: 120, damping: 18, mass: 0.5 });

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 24);
    pointerY.set(ny * 18);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative min-h-[100svh] w-full flex flex-col justify-center overflow-hidden bg-[var(--sumi)] pt-24 pb-16 ${
        paused ? "paused" : ""
      }`}
    >
      {/* Subtle amber ambient glow */}
      <motion.div
        style={{ x: driftX, y: driftY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] max-w-[900px] aspect-square rounded-full bg-[var(--yuzu)]/14 blur-[120px]"
      />

      {/* Giant kinetic dual-direction marquee stripes */}
      <motion.div
        style={{ y: stripesY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[7deg] w-[140vw] select-none z-0"
      >
        <div className="stripe-left font-display text-[clamp(6.5rem,17vw,17rem)] leading-[0.9] text-[var(--yuzu)]">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
            <span
              key={`l-${i}`}
              className={`px-4 ${i % 2 === 1 ? "stroke-yuzu" : ""}`}
            >
              {word}
            </span>
          ))}
        </div>
        <div className="stripe-right font-display text-[clamp(6.5rem,17vw,17rem)] leading-[0.9] text-[var(--washi)]">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
            <span
              key={`r-${i}`}
              className={`px-4 ${i % 2 === 0 ? "stroke-yuzu" : ""}`}
            >
              {word}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Center hero bowl with momentum parallax, rotation, pointer drift & steam */}
      <motion.div
        style={{ y: bowlY, scale: bowlScale, rotate: bowlRotate }}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EASE_EXPO }}
        className="relative z-10 mx-auto w-[min(86vw,540px)] aspect-square"
      >
        {/* Subtle composite-only rising steam plumes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 inset-x-0 flex justify-around px-12 z-20"
        >
          <span
            className="steam-plume w-16 h-28 rounded-full bg-white/30 blur-2xl"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="steam-plume w-20 h-32 rounded-full bg-[var(--yuzu)]/25 blur-2xl"
            style={{ animationDelay: "1.9s" }}
          />
          <span
            className="steam-plume w-16 h-28 rounded-full bg-white/25 blur-2xl"
            style={{ animationDelay: "3.4s" }}
          />
        </div>

        <motion.div
          style={{ x: driftX, y: driftY }}
          className="relative w-full h-full rounded-full overflow-hidden shadow-[0_44px_110px_rgba(0,0,0,0.68)] ring-1 ring-white/15"
        >
          <Image
            src={asset("/images/hero-ramen.jpg")}
            alt="Steaming matte black ceramic bowl of Tsukimi Kuro Tonkotsu ramen"
            fill
            priority
            sizes="(max-width: 768px) 86vw, 540px"
            className="object-cover"
          />
        </motion.div>

        {/* Scroll-linked spinning promo seal */}
        <motion.div
          style={{ rotate: sealRotate }}
          aria-hidden="true"
          className="hidden sm:flex items-center justify-center absolute -bottom-3 -right-3 w-24 h-24 rounded-full bg-[var(--persimmon)] text-[var(--washi)] border border-dashed border-white/60 shadow-2xl"
        >
          <span className="font-jp text-lg font-bold tracking-widest">月見</span>
        </motion.div>
      </motion.div>

      {/* Semantic H1 & metadata + tilted magnetic sticker CTAs */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-[var(--gutter)] mt-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_EXPO }}
          className="text-center md:text-left"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[var(--yuzu)] mb-2">
            東京ラーメン · CRAFTED DAILY FROM 4 AM
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,4.2rem)] text-[var(--washi)] leading-[0.95]">
            Slow Broth. Sharp Fire.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE_EXPO }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticSticker
            href="/menu"
            rotate={-6}
            className="bg-[var(--yuzu)] text-[var(--sumi)] hover:bg-[var(--washi)]"
          >
            Explore Menu
          </MagneticSticker>
          <MagneticSticker
            href="/reserve"
            rotate={4}
            className="bg-[var(--sumi)] text-[var(--yuzu)] border border-[var(--yuzu)] hover:bg-[var(--yuzu)] hover:text-[var(--sumi)]"
          >
            Reserve a Seat
          </MagneticSticker>
        </motion.div>
      </div>

      {/* Motion pause/play accessibility button */}
      <button
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play background motion" : "Pause background motion"}
        style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))" }}
        className="absolute left-5 z-20 w-9 h-9 rounded-full border border-white/20 bg-[var(--sumi)]/70 backdrop-blur-sm flex items-center justify-center text-[var(--washi)]/75 hover:text-[var(--yuzu)] hover:border-[var(--yuzu)] active:scale-95 transition-[color,border-color,transform] duration-150"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}
