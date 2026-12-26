"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { MagneticSticker, Reveal, SplitHeading } from "@/components/motion/primitives";
import { asset } from "@/lib/asset";

export function ChefSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const imgY = useTransform(smoothProgress, [0, 1], [-28, 32]);
  const stampRotate = useTransform(smoothProgress, [0, 1], [-24, 24]);

  return (
    <section ref={ref} className="px-[var(--gutter)] my-12 md:my-20">
      <div className="panel max-w-[1360px] mx-auto bg-[var(--yuzu)] text-[var(--sumi)] px-6 sm:px-10 md:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-jp text-sm tracking-[0.25em] text-[var(--sumi)]/70 font-bold block">
              料理長 · THE COUNTER
            </span>
            <SplitHeading
              text="Twelve Seats. One Fire. Zero Rush."
              className="text-[clamp(2.8rem,5.8vw,5.4rem)] text-[var(--sumi)]"
            />
            <Reveal delay={0.12}>
              <p className="text-base md:text-lg text-[var(--sumi)]/85 max-w-md leading-relaxed">
                Chef Haruto Takahashi trained across Sapporo and Hakata before opening Tsukimi—a
                twelve-seat hinoki counter where steam hits the glass before the bowl hits your
                hands.
              </p>
            </Reveal>
            <div className="pt-4">
              <MagneticSticker
                href="/reserve"
                rotate={4}
                className="bg-[var(--sumi)] text-[var(--yuzu)] hover:bg-[var(--persimmon)] hover:text-[var(--washi)]"
              >
                Book the Counter
              </MagneticSticker>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-[var(--sumi)] shadow-2xl">
              <motion.div style={{ y: imgY }} className="absolute -inset-6">
                <Image
                  src={asset("/images/chef-kitchen.jpg")}
                  alt="Ramen chef lifting steaming hand-pulled noodles over a hinoki counter"
                  fill
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="object-cover"
                />
              </motion.div>
            </div>
            <motion.div
              style={{ rotate: stampRotate }}
              className="hidden sm:flex items-center justify-center absolute -bottom-5 -left-5 w-24 h-24 rounded-full bg-[var(--persimmon)] text-[var(--washi)] font-jp text-2xl font-bold shadow-xl"
            >
              月見
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
