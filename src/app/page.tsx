import { HeroSection } from "@/components/HeroSection";
import { MenuPreview } from "@/components/MenuPreview";
import { ValuesSection } from "@/components/ValuesSection";
import { DishWheel } from "@/components/DishWheel";
import { ChefSection } from "@/components/ChefSection";
import { ReviewsSection } from "@/components/ReviewsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MenuPreview />
      <ValuesSection />
      <DishWheel />
      <ChefSection />
      <ReviewsSection />
    </>
  );
}
