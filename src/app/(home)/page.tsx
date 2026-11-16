import HeroContainer from "@/components/hero-container";
import LocationContainer from "@/components/location-container";
import PreviewContainer from "@/components/preview-container";
import PricingContainer from "@/components/pricing-container";
import PromotionBannerContainer from "@/components/promotion-banner-container";

export default function Homepage() {
  return (
    <>
      <div className="mb-12 flex flex-1 flex-col justify-center">
        <HeroContainer />
        <PromotionBannerContainer className="mt-12" />
      </div>

      <PricingContainer className="border-t border-border py-12" />
      <PreviewContainer className="border-t border-border py-12" />
      <LocationContainer className="border-t border-border py-12" />
    </>
  );
}
