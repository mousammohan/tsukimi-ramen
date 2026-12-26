"use client";

import { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";
import Link from "next/link";

export const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function RollText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`roll ${className}`}>
      <span data-copy={text}>{text}</span>
    </span>
  );
}

interface MagneticStickerProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  rotate?: number;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticSticker({
  children,
  href,
  onClick,
  className = "",
  rotate = -6,
  type = "button",
  disabled = false,
}: MagneticStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.5 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.5 });
  const [hovered, setHovered] = useState(false);

  function handleMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  }

  function handleLeave() {
    setHovered(false);
    x.set(0);
    y.set(0);
  }

  const baseClass = `sticker-ring inline-flex items-center justify-center rounded-full px-7 h-14 font-bold uppercase tracking-wider text-sm cursor-pointer select-none transition-colors duration-300 ${className}`;

  const content = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      animate={{ rotate: hovered ? 0 : rotate, scale: hovered ? 1.04 : 1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={baseClass}>
          {children}
        </Link>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}

export function SplitHeading({
  text,
  className = "",
  as = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag className={`font-display ${className}`}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em] mr-[0.22em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.68,
              delay: delay + i * 0.06,
              ease: EASE_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
