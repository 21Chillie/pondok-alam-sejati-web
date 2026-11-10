import AboutContainer from "@/components/about-container";
import HeroContainer from "@/components/hero-container";
import PromotionBannerContainer from "@/components/promotion-banner-container";

export default function Homepage() {
  return (
    <>
      <div className="flex flex-1 flex-col justify-center">
        <HeroContainer />
        <PromotionBannerContainer className="my-12" />
      </div>

      <AboutContainer />
    </>
  );
}
