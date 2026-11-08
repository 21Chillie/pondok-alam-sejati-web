import HeroContainer from "@/components/hero-container";
import PromotionBannerContainer from "@/components/promotion-banner-container";

export default function Homepage() {
  return (
    <>
      <HeroContainer />
      <PromotionBannerContainer className="my-12" />
    </>
  );
}
