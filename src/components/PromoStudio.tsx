"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { RotateCcw, Copy, Check, Sparkles, Play } from "lucide-react";
import { DISHES, formatPrice } from "@/data/menu";
import { EASE_EXPO, SplitHeading } from "@/components/motion/primitives";

type Energy = "calm" | "crisp" | "kinetic";
type ThemeKey = "yuzu" | "persimmon" | "matcha";
type FormatKey = "16:9" | "9:16";

const PRESETS = [
  {
    id: "midnight",
    label: "Midnight Broth",
    dishSlug: "kuro-tonkotsu",
    headline: "18 Hours In One Bowl",
    badge: "TONKOTSU · 4 AM",
    theme: "yuzu" as ThemeKey,
    energy: "crisp" as Energy,
  },
  {
    id: "fire",
    label: "Fire & Wok",
    dishSlug: "hokkaido-spicy-miso",
    headline: "Blistered Over Flame",
    badge: "SPICY MISO · HOT",
    theme: "persimmon" as ThemeKey,
    energy: "kinetic" as Energy,
  },
  {
    id: "amber",
    label: "Amber Clarity",
    dishSlug: "tokyo-amber-shoyu",
    headline: "Quiet Tokyo Classic",
    badge: "SHOYU · CLEAR DASHI",
    theme: "matcha" as ThemeKey,
    energy: "calm" as Energy,
  },
  {
    id: "silk",
    label: "Chili Silk",
    dishSlug: "sesame-tantanmen",
    headline: "Numbing Sesame Heat",
    badge: "TANTANMEN · SANSHO",
    theme: "persimmon" as ThemeKey,
    energy: "kinetic" as Energy,
  },
];

const THEMES: Record<ThemeKey, { bg: string; accent: string; text: string; name: string }> = {
  yuzu: { bg: "#0f1419", accent: "#e8a317", text: "#f6f1e7", name: "Yuzu" },
  persimmon: { bg: "#1b1210", accent: "#c84b31", text: "#f6f1e7", name: "Persimmon" },
  matcha: { bg: "#0e1d17", accent: "#f4be37", text: "#f6f1e7", name: "Matcha" },
};

const ENERGIES: Record<Energy, { label: string; stiffness: number; damping: number; spin: number; duration: number }> = {
  calm: { label: "Calm", stiffness: 90, damping: 24, spin: 8, duration: 0.9 },
  crisp: { label: "Crisp", stiffness: 190, damping: 22, spin: 18, duration: 0.58 },
  kinetic: { label: "Kinetic", stiffness: 310, damping: 16, spin: 32, duration: 0.42 },
};

export function PromoStudio() {
  const [presetId, setPresetId] = useState("midnight");
  const [themeKey, setThemeKey] = useState<ThemeKey>("yuzu");
  const [energy, setEnergy] = useState<Energy>("crisp");
  const [format, setFormat] = useState<FormatKey>("16:9");
  const [headline, setHeadline] = useState("18 Hours In One Bowl");
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const dish = DISHES.find((d) => d.slug === activePreset.dishSlug) ?? DISHES[0];
  const theme = THEMES[themeKey];
  const motionCfg = ENERGIES[energy];

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setPresetId(preset.id);
    setThemeKey(preset.theme);
    setEnergy(preset.energy);
    setHeadline(preset.headline);
    setReplayKey((k) => k + 1);
  }

  function handleReplay() {
    setReplayKey((k) => k + 1);
  }

  async function handleCopy() {
    const snippet = `// TSUKIMI Motion Preset (${activePreset.label})
const motionConfig = {
  theme: "${themeKey}",
  aspectRatio: "${format}",
  transition: {
    type: "spring",
    stiffness: ${motionCfg.stiffness},
    damping: ${motionCfg.damping},
  },
  duration: ${motionCfg.duration},
  headline: ${JSON.stringify(headline)},
  dish: "${dish.slug}",
};`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="promo-studio"
      className="px-[var(--gutter)] my-14 md:my-24 scroll-mt-24"
    >
      <div className="panel max-w-[1360px] mx-auto bg-[var(--sumi-soft)] border border-white/10 text-[var(--washi)] px-5 sm:px-9 md:px-14 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="inline-flex items-center gap-2 font-jp text-xs sm:text-sm tracking-[0.26em] text-[var(--yuzu)] mb-3">
              <Sparkles className="w-4 h-4" />
              プロモスタジオ · PROMO &amp; MOTION GENERATOR
            </span>
            <SplitHeading
              text="Direct Your Own Ramen Promo"
              className="text-[clamp(2.5rem,5.5vw,5rem)] text-[var(--washi)]"
            />
          </div>
          <p className="text-sm sm:text-base text-[var(--washi)]/75 max-w-md leading-relaxed">
            Live Framer Motion showcase. Switch presets, tune spring physics, swap the aspect
            ratio, and replay the entrance animation on the spot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Controls */}
          <div className="lg:col-span-5 space-y-6 rounded-[28px] bg-[var(--sumi)]/80 border border-white/10 p-5 sm:p-7">
            {/* Presets */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--washi)]/55 mb-3">
                Promo Scene
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((p) => {
                  const active = p.id === presetId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => applyPreset(p)}
                      className={`h-11 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-left border transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.97] ${
                        active
                          ? "bg-[var(--yuzu)] text-[var(--sumi)] border-[var(--yuzu)]"
                          : "border-white/15 text-[var(--washi)]/85 hover:border-[var(--yuzu)]"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Headline input (16px to prevent iOS zoom) */}
            <div>
              <label
                htmlFor="promo-headline"
                className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--washi)]/55 mb-2"
              >
                Headline Copy
              </label>
              <input
                id="promo-headline"
                type="text"
                maxLength={32}
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/15 text-base text-[var(--washi)] focus:outline-none focus:ring-2 focus:ring-[var(--yuzu)]"
                placeholder="Type promo headline..."
              />
            </div>

            {/* Motion Energy + Aspect Ratio */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--washi)]/55 mb-2">
                  Motion Energy
                </p>
                <div className="flex gap-1.5 bg-white/5 p-1 rounded-full">
                  {(["calm", "crisp", "kinetic"] as Energy[]).map((eKey) => {
                    const active = energy === eKey;
                    return (
                      <button
                        key={eKey}
                        onClick={() => {
                          setEnergy(eKey);
                          setReplayKey((k) => k + 1);
                        }}
                        className={`relative flex-1 h-9 rounded-full text-[11px] font-bold uppercase transition-colors ${
                          active ? "text-[var(--sumi)]" : "text-[var(--washi)]/70"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="studio-energy-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[var(--yuzu)]"
                          />
                        )}
                        <span className="relative z-10">{ENERGIES[eKey].label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--washi)]/55 mb-2">
                  Frame Format
                </p>
                <div className="flex gap-1.5 bg-white/5 p-1 rounded-full">
                  {(["16:9", "9:16"] as FormatKey[]).map((f) => {
                    const active = format === f;
                    return (
                      <button
                        key={f}
                        onClick={() => {
                          setFormat(f);
                          setReplayKey((k) => k + 1);
                        }}
                        className={`relative flex-1 h-9 rounded-full text-[11px] font-bold uppercase transition-colors ${
                          active ? "text-[var(--sumi)]" : "text-[var(--washi)]/70"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="studio-format-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[var(--washi)]"
                          />
                        )}
                        <span className="relative z-10">{f}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Palette Swatches */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--washi)]/55 mb-2">
                Stage Palette
              </p>
              <div className="flex gap-2.5">
                {(Object.keys(THEMES) as ThemeKey[]).map((tKey) => {
                  const t = THEMES[tKey];
                  const active = tKey === themeKey;
                  return (
                    <button
                      key={tKey}
                      onClick={() => {
                        setThemeKey(tKey);
                        setReplayKey((k) => k + 1);
                      }}
                      className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-xs font-bold uppercase transition-[border-color,transform] duration-150 active:scale-95 ${
                        active
                          ? "border-[var(--yuzu)] bg-white/10 text-[var(--washi)]"
                          : "border-white/15 text-[var(--washi)]/70"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-white/30"
                        style={{ backgroundColor: t.accent }}
                      />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleReplay}
                className="flex-1 min-w-[140px] h-12 rounded-full bg-[var(--yuzu)] text-[var(--sumi)] font-bold uppercase text-xs tracking-wider inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-[background-color,transform] duration-150"
              >
                <RotateCcw className="w-4 h-4" />
                Replay Motion
              </button>
              <button
                onClick={handleCopy}
                className="flex-1 min-w-[140px] h-12 rounded-full border border-white/25 text-[var(--washi)] font-bold uppercase text-xs tracking-wider inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-[border-color,color,transform] duration-150"
              >
                {copied ? <Check className="w-4 h-4 text-[var(--yuzu)]" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied Spec" : "Copy Preset"}
              </button>
            </div>
          </div>

          {/* Live Animated Promo Stage */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              style={{ backgroundColor: theme.bg }}
              className={`relative rounded-[32px] overflow-hidden border border-white/15 shadow-2xl w-full flex items-center justify-center ${
                format === "16:9"
                  ? "aspect-[16/10] sm:aspect-[16/9]"
                  : "aspect-[9/14] max-w-[340px]"
              }`}
            >
              {/* Soft spotlight glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  background: `radial-gradient(circle at 65% 50%, ${theme.accent}, transparent 60%)`,
                }}
              />

              {/* Subtle diagonal sheen sweep */}
              <div key={`sheen-${replayKey}`} className="promo-sheen pointer-events-none" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${presetId}-${replayKey}-${format}-${energy}`}
                  className={`relative z-10 w-full h-full p-6 sm:p-10 flex ${
                    format === "16:9"
                      ? "flex-col sm:flex-row items-center justify-between gap-6"
                      : "flex-col items-center justify-between text-center py-9"
                  }`}
                >
                  {/* Copy Lead */}
                  <div className={format === "16:9" ? "flex-1 space-y-3 sm:space-y-4 text-center sm:text-left" : "space-y-3"}>
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: motionCfg.duration * 0.8, ease: EASE_EXPO }}
                      style={{ backgroundColor: theme.accent, color: theme.bg }}
                      className="inline-block rounded-full px-3.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em]"
                    >
                      {activePreset.badge}
                    </motion.span>

                    <motion.h3
                      initial={{ opacity: 0, y: 26, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: motionCfg.stiffness,
                        damping: motionCfg.damping,
                        delay: 0.06,
                      }}
                      className={`font-display leading-[0.9] text-[var(--washi)] ${
                        format === "16:9"
                          ? "text-[clamp(2rem,4.2vw,3.8rem)]"
                          : "text-[clamp(2.2rem,8vw,3.2rem)]"
                      }`}
                    >
                      {headline || "TSUKIMI RAMEN"}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: motionCfg.duration, delay: 0.16, ease: EASE_EXPO }}
                      className={`flex items-center gap-3 pt-1 ${
                        format === "16:9" ? "justify-center sm:justify-start" : "justify-center"
                      }`}
                    >
                      <span
                        style={{ color: theme.accent }}
                        className="font-display text-2xl sm:text-3xl"
                      >
                        {formatPrice(dish.price)}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-[var(--washi)]/65 font-bold">
                        · {dish.name}
                      </span>
                    </motion.div>
                  </div>

                  {/* Animated Dish Cutout */}
                  <div className={`relative shrink-0 ${format === "16:9" ? "w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64" : "w-48 h-48"}`}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.82, rotate: -motionCfg.spin }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: motionCfg.stiffness,
                        damping: motionCfg.damping,
                        delay: 0.1,
                      }}
                      className="relative w-full h-full rounded-full overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)] ring-2 ring-white/20"
                    >
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 768px) 200px, 260px"
                        className="object-cover"
                      />
                    </motion.div>

                    {/* Kanji Stamp Seal */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1, rotate: 12 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                        delay: 0.24,
                      }}
                      style={{ backgroundColor: theme.accent, color: theme.bg }}
                      className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full font-jp font-bold text-sm flex items-center justify-center shadow-lg"
                    >
                      {dish.kanji.slice(0, 2)}
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Live preview pill */}
              <div className="pointer-events-none absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/45 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80">
                <Play className="w-2.5 h-2.5 fill-current text-[var(--yuzu)]" />
                Live {motionCfg.label} · {format}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
