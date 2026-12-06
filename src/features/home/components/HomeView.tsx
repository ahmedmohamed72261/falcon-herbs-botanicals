import { HeroBannerThree } from "./HeroBannerThree";
import { AboutTileSection } from "./AboutTileSection";
import { StaggeredServicesSection } from "./StaggeredServicesSection";
import { OrganicCtaBanner } from "./OrganicCtaBanner";
import { StrainGuideCarousel } from "./StrainGuideCarousel";
import { SkillsQualitySection } from "./SkillsQualitySection";
import { BlogPreviewSection } from "./BlogPreviewSection";

export function HomeView() {
  return (
    <>
      <HeroBannerThree />
      <AboutTileSection />
      <StaggeredServicesSection />
      <OrganicCtaBanner />
      <StrainGuideCarousel />
      <SkillsQualitySection />
      <BlogPreviewSection />
    </>
  );
}
