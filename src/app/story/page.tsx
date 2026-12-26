import type { Metadata } from "next";
import Image from "next/image";
import { MagneticSticker, Reveal, SplitHeading } from "@/components/motion/primitives";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Craft & Story",
  description: "Eighteen hours of simmering broth, daily Hokkaido wheat noodles, and our twelve-seat hinoki counter.",
};

const TIMELINE = [
  {
    time: "04:00 AM",
    title: "Fire & Bones",
    desc: "Heritage pork bones and Hokkaido kombu hit the cast-iron pots. Rolling boil begins before the city wakes.",
  },
  {
    time: "07:30 AM",
    title: "Noodle Milling",
    desc: "Spring-water dough is rolled, rested, and sliced to 1.4mm for our crisp Hakata and wavy Sapporo styles.",
  },
  {
    time: "10:00 AM",
    title: "Tare & Rayu",
    desc: "Black garlic oil is scorched until smoky-sweet, and aged cedar shoyu tare is tasted by Chef Haruto.",
  },
  {
    time: "11:30 AM",
    title: "Noren Rises",
    desc: "First twelve seats open. Steam fills the cedar room until the final pot runs dry at 10:30 PM.",
  },
];

export default function StoryPage() {
  return (
    <div className="pt-32 pb-24 px-[var(--gutter)] bg-[var(--sumi)] min-h-screen">
      <div className="max-w-[1360px] mx-auto space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="font-jp text-sm tracking-[0.28em] text-[var(--yuzu)] block mb-3">
              物語 · CRAFT & STORY
            </span>
            <SplitHeading
              as="h1"
              text="Patience Is The Loudest Ingredient"
              className="text-[clamp(3rem,6.5vw,6.2rem)] text-[var(--washi)]"
            />
          </div>
          <Reveal className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[var(--washi)]/80 leading-relaxed">
              Tsukimi means “moon-viewing”—named for the amber ajitama yolk floating in dark
              broth. Every detail of the room, from charred cedar walls to matte black stoneware,
              is built to quiet the noise outside.
            </p>
          </Reveal>
        </div>

        <div className="relative aspect-[16/9] rounded-[40px] overflow-hidden shadow-2xl ring-1 ring-white/10">
          <Image
            src={asset("/images/izakaya-bar.jpg")}
            alt="Interior of Tsukimi ramen counter with charred cedar walls and warm pendant lanterns"
            fill
            priority
            sizes="(max-width: 1360px) 100vw, 1360px"
            className="object-cover"
          />
        </div>

        <div className="panel bg-[var(--matcha)] text-[var(--washi)] p-8 sm:p-12 md:p-16">
          <h2 className="font-display text-4xl sm:text-6xl text-[var(--yuzu)] mb-12">
            A Day In The Kitchen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TIMELINE.map((step, i) => (
              <Reveal key={step.time} delay={i * 0.08} className="space-y-3 border-t border-dashed border-white/25 pt-6">
                <span className="font-display text-2xl text-[var(--yuzu)] block">
                  {step.time}
                </span>
                <h3 className="font-display text-2xl">{step.title}</h3>
                <p className="text-sm text-[var(--washi)]/80 leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex justify-center md:justify-start">
            <MagneticSticker
              href="/reserve"
              rotate={-4}
              className="bg-[var(--yuzu)] text-[var(--sumi)] hover:bg-[var(--washi)]"
            >
              Reserve Your Seat
            </MagneticSticker>
          </div>
        </div>
      </div>
    </div>
  );
}
