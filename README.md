# TSUKIMI 月見 — Craft Ramen & Japanese Kitchen

A prestige **Next.js 15 App Router** restaurant prototype inspired by the editorial color-blocked energy of `ko-res`, reimagined for a contemporary Tokyo ramen house with a Sumi Indigo, Yuzu Amber, Washi Cream, Matcha Moss, and Persimmon Vermilion palette.

## Next.js & Engineering Highlights
- **App Router Architecture**: Server Components by default, isolated `"use client"` interactive islands.
- **Dynamic SSG Routes**: `/dishes/[slug]` powered by `generateStaticParams()` and `generateMetadata()`.
- **API Route Handler**: `POST /api/reservations` with server-side validation and booking confirmation codes.
- **Performance & Fonts**: `next/font/google` (`Anton`, `Plus Jakarta Sans`, `Noto Serif JP`) and `next/image` with AVIF/WebP optimization.
- **Pro Motion System (`framer-motion`)**:
  - `useScroll` + `useTransform` hero & chef portrait parallax
  - `useSpring` scroll progress indicator & rotating dish wheel
  - `layoutId` shared-element navigation underline & menu filter pills
  - `AnimatePresence` full-screen dashed drawer, slide-over order bag, toast, and grid filtering
  - Magnetic tilted sticker CTAs, kinetic `RollText` hover links, and masked `SplitHeading` reveals
  - Full `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`)
- **Persistent State**: `localStorage`-backed Order Bag context shared across pages and reservations.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```
