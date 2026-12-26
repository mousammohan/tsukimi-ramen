import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, Droplets } from "lucide-react";
import { DISHES, formatPrice, getDishBySlug } from "@/data/menu";
import { DishDetailActions } from "@/components/DishDetailActions";

export function generateStaticParams() {
  return DISHES.map((dish) => ({ slug: dish.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dish = getDishBySlug(slug);
  if (!dish) return { title: "Dish Not Found" };
  return {
    title: `${dish.name} (${dish.kanji})`,
    description: dish.shortDesc,
  };
}

export default async function DishDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dish = getDishBySlug(slug);
  if (!dish) notFound();

  const related = DISHES.filter((d) => d.slug !== dish.slug).slice(0, 3);

  return (
    <div className="pt-28 pb-24 px-[var(--gutter)] bg-[var(--sumi)] min-h-screen">
      <div className="max-w-[1360px] mx-auto">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--yuzu)] hover:text-[var(--washi)] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Dish Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square rounded-[40px] bg-[var(--washi)] p-8 sm:p-12 shadow-2xl overflow-hidden">
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-xl">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover"
                />
              </div>
              <span className="absolute top-6 right-6 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] font-jp font-bold text-sm px-4 py-1.5">
                {dish.kanji}
              </span>
            </div>
          </div>

          {/* Tasting Notes & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full bg-[var(--matcha)] text-[var(--yuzu)] text-xs font-bold uppercase tracking-widest px-4 py-1.5">
              {dish.category}
            </span>
            <h1 className="font-display text-[clamp(3rem,6vw,5.4rem)] text-[var(--washi)] leading-[0.92]">
              {dish.name}
            </h1>
            <p className="font-display text-4xl text-[var(--yuzu)]">
              {formatPrice(dish.price)}
            </p>
            <p className="text-base sm:text-lg text-[var(--washi)]/80 leading-relaxed max-w-xl">
              {dish.description}
            </p>

            {/* Flavor Telemetry */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-dashed border-white/20">
              <div>
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[var(--washi)]/60 font-bold">
                  <Clock className="w-3.5 h-3.5 text-[var(--yuzu)]" />
                  Simmer
                </span>
                <p className="font-display text-2xl mt-1">
                  {dish.simmerHours > 0 ? `${dish.simmerHours} hrs` : "Fresh"}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[var(--washi)]/60 font-bold">
                  <Droplets className="w-3.5 h-3.5 text-[var(--yuzu)]" />
                  Richness
                </span>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`h-2 flex-1 rounded-full ${
                        n <= dish.richness ? "bg-[var(--yuzu)]" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[var(--washi)]/60 font-bold">
                  <Flame className="w-3.5 h-3.5 text-[var(--persimmon)]" />
                  Heat
                </span>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`h-2 flex-1 rounded-full ${
                        n <= dish.spice ? "bg-[var(--persimmon)]" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Key Components */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--yuzu)] mb-3">
                Inside the Bowl
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--washi)]/85">
                {dish.ingredients.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--yuzu)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <DishDetailActions dish={dish} />
          </div>
        </div>

        {/* Related bowls */}
        <section className="mt-24 pt-16 border-t border-dashed border-white/15">
          <h2 className="font-display text-4xl sm:text-5xl text-[var(--yuzu)] mb-10">
            Pair It With
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/dishes/${r.slug}`}
                className="group rounded-[24px] bg-[var(--sumi-soft)] border border-white/10 p-5 flex items-center gap-4 hover:border-[var(--yuzu)] transition-colors"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden bg-[var(--washi)] shrink-0">
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl group-hover:text-[var(--yuzu)] transition-colors">
                    {r.name}
                  </h3>
                  <p className="text-sm text-[var(--yuzu)] font-bold">
                    {formatPrice(r.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
