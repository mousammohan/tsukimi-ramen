# TSUKIMI — Craft Ramen & Japanese Kitchen

## Project overview
Prestige ramen-house website prototype. The problem: a high-end restaurant site must sell the experience, show the menu and take reservations with motion that feels crafted, not templated.

## Features
- Dynamic dish pages, menu filtering and order bag
- Reservation API route with validation and confirmation codes
- Framer Motion parallax, shared-element navigation, reduced-motion support
- Persistent order bag across pages

## Tech stack
Next.js 15 (App Router), TypeScript, Framer Motion, next/font, next/image.

## Installation / setup
See "Getting Started" below: `npm install && npm run dev`.

## Live demo
https://mousammohan.github.io/tsukimi-ramen/

---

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

## Limitations

Prototype with sample menu content. Reservations use the demo API route in this repo; no real tables are booked and no payment is taken.
