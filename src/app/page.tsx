import { SHOWCASE_CHAPTERS } from "@/data/showcase";
import { ExplodedDishChapter } from "@/components/ExplodedDishChapter";
import { MenuSection } from "@/components/MenuSection";
import { PromoRibbon } from "@/components/PromoRibbon";
import { VisitSection } from "@/components/VisitSection";

export default function HomePage() {
  return (
    <>
      {SHOWCASE_CHAPTERS.map((chapter) => (
        <ExplodedDishChapter key={chapter.number} chapter={chapter} />
      ))}
      <MenuSection />
      <PromoRibbon />
      <VisitSection />
    </>
  );
}
