import { BuiltDifferent } from "@/components/sections/BuiltDifferent";
import { CategoryTiles } from "@/components/sections/CategoryTiles";
import { DetailsSection } from "@/components/sections/DetailsSection";
import { EditorialBand } from "@/components/sections/EditorialBand";
import { FeaturedGrid } from "@/components/sections/FeaturedGrid";
import { HeroSection } from "@/components/sections/HeroSection";
import { OnFootSection } from "@/components/sections/OnFootSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialBand />
      <OnFootSection />
      <FeaturedGrid />
      <CategoryTiles />
      <DetailsSection />
      <BuiltDifferent />
    </>
  );
}
