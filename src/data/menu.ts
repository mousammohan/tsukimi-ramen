import { asset } from "@/lib/asset";

export type DishCategory = "Tonkotsu" | "Shoyu" | "Miso" | "Spicy" | "Sides";

export interface Dish {
  slug: string;
  name: string;
  kanji: string;
  category: DishCategory;
  price: number;
  simmerHours: number;
  richness: number; // 1-5
  spice: number; // 0-5
  shortDesc: string;
  description: string;
  ingredients: string[];
  image: string;
  accent: string;
  featured?: boolean;
  pairing?: string;
}

export const DISHES: Dish[] = [
  {
    slug: "kuro-tonkotsu",
    name: "Kuro Tonkotsu",
    kanji: "黒豚骨",
    category: "Tonkotsu",
    price: 19,
    simmerHours: 18,
    richness: 5,
    spice: 1,
    shortDesc: "18-hour pork bone broth, charred black garlic oil, jammy egg.",
    description:
      "Our flagship bowl. Heritage pork bones rolled at a fierce boil for eighteen hours until emulsified into velvet. Finished with house-scorched mayu black garlic oil, aburi pork belly chashu, wood-ear mushrooms, and a 6-minute ajitama egg marinated in aged mirin tare.",
    ingredients: [
      "18h emulsified pork broth",
      "Scorched black garlic mayu",
      "Aburi Berkshire chashu",
      "6-minute ajitama egg",
      "Wood-ear mushrooms",
      "Thin alkaline Hakata noodles",
    ],
    image: asset("/images/dish-tonkotsu.jpg"),
    accent: "#E8A317",
    featured: true,
    pairing: "Crispy Pork Gyoza",
  },
  {
    slug: "tokyo-amber-shoyu",
    name: "Tokyo Amber Shoyu",
    kanji: "琥珀醤油",
    category: "Shoyu",
    price: 18,
    simmerHours: 12,
    richness: 3,
    spice: 0,
    shortDesc: "Crystal chicken-dashi broth, double-fermented kioke soy tare.",
    description:
      "Restrained, aromatic, and luminous. A clear chintan broth simmered gently with whole pasture-raised chicken, Hokkaido kombu, and dried niboshi sardines. Dressed with cedar-barrel aged shoyu tare, tender bamboo menma, crisp Ariake nori, and hand-cut wavy noodles.",
    ingredients: [
      "Clear chicken & kombu dashi",
      "Kioke cedar-aged shoyu tare",
      "Slow-braised pork shoulder",
      "House-seasoned menma",
      "Ariake first-harvest nori",
      "Wavy spring-water noodles",
    ],
    image: asset("/images/dish-shoyu.jpg"),
    accent: "#1E3A2F",
    featured: true,
    pairing: "Crispy Pork Gyoza",
  },
  {
    slug: "hokkaido-spicy-miso",
    name: "Hokkaido Spicy Miso",
    kanji: "辛味噌",
    category: "Miso",
    price: 20,
    simmerHours: 14,
    richness: 5,
    spice: 3,
    shortDesc: "Wok-blistered red & white miso, roasted corn, cultured butter.",
    description:
      "Built for cold nights. Aged Sapporo red and sweet white miso are caramelized over screaming wok fire with ginger, garlic, and minced pork before meeting our rich broth. Topped with charred sweet corn, a melting pat of cultured butter, crisp bean sprouts, and house chili rayu.",
    ingredients: [
      "Blistered red & white miso",
      "Charred Hokkaido sweet corn",
      "Cultured butter pat",
      "House chili rayu swirl",
      "Crisp wok-tossed sprouts",
      "Thick crinkled Sapporo noodles",
    ],
    image: asset("/images/dish-miso.jpg"),
    accent: "#C84B31",
    featured: true,
    pairing: "Kuro Tonkotsu",
  },
  {
    slug: "sesame-tantanmen",
    name: "Sesame Tantanmen",
    kanji: "担々麺",
    category: "Spicy",
    price: 19,
    simmerHours: 10,
    richness: 4,
    spice: 4,
    shortDesc: "Velvety toasted sesame tare, numbing sansho chili crisp, bok choy.",
    description:
      "Silky, nutty, and electric. Stone-ground golden sesame paste whipped into savory dashi, finished with aromatic Sichuan peppercorn and Japanese sansho chili crisp. Crowned with caramelized pork soboro, charred baby bok choy, and toasted white sesame.",
    ingredients: [
      "Stone-ground golden sesame tare",
      "Sansho & chili crisp oil",
      "Five-spice pork soboro",
      "Charred baby bok choy",
      "Toasted sesame & scallions",
      "Medium-thin straight noodles",
    ],
    image: asset("/images/dish-tantanmen.jpg"),
    accent: "#C84B31",
    featured: true,
    pairing: "Crispy Pork Gyoza",
  },
  {
    slug: "crispy-pork-gyoza",
    name: "Crispy Pork Gyoza",
    kanji: "焼餃子",
    category: "Sides",
    price: 11,
    simmerHours: 0,
    richness: 3,
    spice: 1,
    shortDesc: "Six hand-pleated dumplings, lace-crisp skillet skirt, yuzu ponzu.",
    description:
      "Folded fresh every afternoon with finely diced heritage pork, napa cabbage, garlic chives, and grated ginger. Steam-seared in cast iron for a shattering golden bottom and served with black vinegar rayu and bright yuzu ponzu.",
    ingredients: [
      "Heritage pork & napa filling",
      "Garlic chives & fresh ginger",
      "Hand-rolled thin wrapper",
      "Black vinegar & chili rayu",
      "Yuzu citrus ponzu dip",
    ],
    image: asset("/images/dish-gyoza.jpg"),
    accent: "#E8A317",
    featured: false,
    pairing: "Tokyo Amber Shoyu",
  },
];

export const VALUES = [
  {
    number: "01",
    kanji: "出汁",
    title: "18-Hour Broth",
    desc: "Every pot starts at 4 AM. Zero shortcuts, zero powders—only bones, kombu, and patience.",
    image: asset("/images/dish-tonkotsu.jpg"),
  },
  {
    number: "02",
    kanji: "自家製麺",
    title: "In-House Noodles",
    desc: "Milled daily with Hokkaido wheat and aged 24 hours for that unmistakable snapping bite.",
    image: asset("/images/dish-shoyu.jpg"),
  },
  {
    number: "03",
    kanji: "火入れ",
    title: "Live Fire Tare",
    desc: "Aged soy, roasted sesame, and miso are blistered over wok flame to lock in deep smoke.",
    image: asset("/images/dish-miso.jpg"),
  },
  {
    number: "04",
    kanji: "月見",
    title: "Six-Minute Eggs",
    desc: "Precision-boiled pasture eggs cured overnight so the yolk glows like a harvest moon.",
    image: asset("/images/dish-tantanmen.jpg"),
  },
];

export const REVIEWS = [
  {
    id: "r1",
    quote: "The Kuro Tonkotsu hits like a quiet back-alley counter in Fukuoka.",
    author: "Kenji Sato",
    role: "Food Critic, Table Notes",
    dish: "Kuro Tonkotsu",
    image: asset("/images/dish-tonkotsu.jpg"),
    bg: "#1E3A2F",
  },
  {
    id: "r2",
    quote: "Crystal-clear shoyu with absurd depth. Best noodles in the city, easily.",
    author: "Maya Lin",
    role: "Chef & Author",
    dish: "Tokyo Amber Shoyu",
    image: asset("/images/dish-shoyu.jpg"),
    bg: "#C84B31",
  },
  {
    id: "r3",
    quote: "That sansho chili oil on the tantanmen lingers in the best possible way.",
    author: "Arjun Nair",
    role: "Regular Guest",
    dish: "Sesame Tantanmen",
    image: asset("/images/dish-tantanmen.jpg"),
    bg: "#0F1419",
  },
];

export function getDishBySlug(slug: string): Dish | undefined {
  return DISHES.find((d) => d.slug === slug);
}

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(0)}`;
}
