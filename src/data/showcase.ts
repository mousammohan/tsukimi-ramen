import { asset } from "@/lib/asset";

export interface Callout {
  label: string;
  side: "left" | "right";
  topPct: number; // vertical position % along exploded visual
}

export interface ShowcaseChapter {
  number: string;
  eyebrow: string;
  dishSlug: string;
  headline: string;
  description: string;
  kanji: string;
  bg: string;
  text: string;
  mutedText: string;
  accentPillBg: string;
  accentPillText: string;
  kanjiColor: string;
  assembledImg: string;
  explodedImg: string;
  spice: number; // 0-3
  badgeText: string;
  callouts: Callout[];
}

export const SHOWCASE_CHAPTERS: ShowcaseChapter[] = [
  {
    number: "01",
    eyebrow: "NO. 01 — SIGNATURE TONKOTSU",
    dishSlug: "kuro-tonkotsu",
    headline: "18 hours in one bowl.",
    description:
      "Silky emulsified pork broth, charred black garlic oil, aburi belly chashu, and a jammy six-minute egg. Zero shortcuts.",
    kanji: "黒豚骨",
    bg: "#c84b31",
    text: "#f6f1e7",
    mutedText: "rgba(246,241,231,0.88)",
    accentPillBg: "#e8f542",
    accentPillText: "#0f1419",
    kanjiColor: "rgba(15,20,25,0.14)",
    assembledImg: asset("/images/dish-tonkotsu.jpg"),
    explodedImg: asset("/images/exploded-tonkotsu.jpg"),
    spice: 1,
    badgeText: "4 AM BOIL",
    callouts: [
      { label: "Ajitama egg", side: "right", topPct: 16 },
      { label: "Seared chashu", side: "left", topPct: 33 },
      { label: "Black garlic oil", side: "right", topPct: 48 },
      { label: "18h golden broth", side: "left", topPct: 58 },
      { label: "Hakata noodles", side: "right", topPct: 72 },
    ],
  },
  {
    number: "02",
    eyebrow: "NO. 02 — CLEAR DASHI CLASSIC",
    dishSlug: "tokyo-amber-shoyu",
    headline: "Amber clarity. Deep fire.",
    description:
      "Crystal chicken-kombu chintan dressed with cedar-barrel aged soy tare, house menma, and spring-water wavy noodles.",
    kanji: "琥珀醤油",
    bg: "#e8a317",
    text: "#0f1419",
    mutedText: "rgba(15,20,25,0.82)",
    accentPillBg: "#0f1419",
    accentPillText: "#f6f1e7",
    kanjiColor: "rgba(15,20,25,0.1)",
    assembledImg: asset("/images/dish-shoyu.jpg"),
    explodedImg: asset("/images/exploded-shoyu.jpg"),
    spice: 0,
    badgeText: "CEDAR AGED",
    callouts: [
      { label: "Ariake nori", side: "right", topPct: 15 },
      { label: "Menma shoots", side: "left", topPct: 32 },
      { label: "Braised shoulder", side: "right", topPct: 46 },
      { label: "Kioke shoyu tare", side: "left", topPct: 58 },
      { label: "Wavy noodles", side: "right", topPct: 74 },
    ],
  },
  {
    number: "03",
    eyebrow: "NO. 03 — SICHUAN MEETS TOKYO",
    dishSlug: "sesame-tantanmen",
    headline: "Main character noodles.",
    description:
      "Stone-ground golden sesame paste whipped into savory dashi, finished with numbing sansho chili crisp and charred bok choy.",
    kanji: "担々麺",
    bg: "#e9d8d0",
    text: "#0f1419",
    mutedText: "rgba(15,20,25,0.78)",
    accentPillBg: "#c84b31",
    accentPillText: "#f6f1e7",
    kanjiColor: "rgba(200,75,49,0.12)",
    assembledImg: asset("/images/dish-tantanmen.jpg"),
    explodedImg: asset("/images/exploded-tantanmen.jpg"),
    spice: 2,
    badgeText: "NUMBING HEAT",
    callouts: [
      { label: "Charred bok choy", side: "right", topPct: 14 },
      { label: "Sesame paste", side: "left", topPct: 30 },
      { label: "Crushed peanuts", side: "right", topPct: 42 },
      { label: "Sansho chili oil", side: "left", topPct: 54 },
      { label: "Pork soboro", side: "right", topPct: 68 },
    ],
  },
  {
    number: "04",
    eyebrow: "NO. 04 — WOK FIRED",
    dishSlug: "hokkaido-spicy-miso",
    headline: "Heat check.",
    description:
      "Red and white Sapporo miso blistered over screaming wok flame, crowned with charred sweet corn, cultured butter, and chili rayu.",
    kanji: "辛味噌",
    bg: "#1e3a2f",
    text: "#f6f1e7",
    mutedText: "rgba(246,241,231,0.85)",
    accentPillBg: "#e8a317",
    accentPillText: "#0f1419",
    kanjiColor: "rgba(232,163,23,0.14)",
    assembledImg: asset("/images/dish-miso.jpg"),
    explodedImg: asset("/images/exploded-miso.jpg"),
    spice: 3,
    badgeText: "WOK FIRED",
    callouts: [
      { label: "Butter & corn", side: "right", topPct: 16 },
      { label: "Bean sprouts", side: "left", topPct: 32 },
      { label: "Chili rayu", side: "right", topPct: 46 },
      { label: "Blistered miso", side: "left", topPct: 58 },
      { label: "Sapporo noodles", side: "right", topPct: 72 },
    ],
  },
];
