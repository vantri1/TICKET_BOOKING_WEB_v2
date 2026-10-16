import { HeroSection } from "@/components/sections/home/hero-section";
import { CategoriesSection } from "@/components/sections/home/categories-section";
import { FeaturedEventsSection } from "@/components/sections/home/featured-events-section";
import { UpcomingEventsSection } from "@/components/sections/home/upcoming-events-section";
import { ValuePropositionSection } from "@/components/sections/home/value-proposition-section";
import { CtaSection } from "@/components/sections/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedEventsSection />
      <UpcomingEventsSection />
      <ValuePropositionSection />
      <CtaSection />
    </>
  );
}
