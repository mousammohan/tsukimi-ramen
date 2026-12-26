import { HeroSection } from "@/components/HeroSection";
import { PromoRibbon } from "@/components/PromoRibbon";
import { PromoStudio } from "@/components/PromoStudio";
import { MenuPreview } from "@/components/MenuPreview";
import { ValuesSection } from "@/components/ValuesSection";
import { DishWheel } from "@/components/DishWheel";
import { ChefSection } from "@/components/ChefSection";
import { ReviewsSection } from "@/components/ReviewsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromoRibbon />
      <PromoStudio />
      <MenuPreview />
      <ValuesSection />
      <DishWheel />
      <ChefSection />
      <ReviewsSection />
    </>
  );
}
