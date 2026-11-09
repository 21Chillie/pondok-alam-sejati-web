import { cn } from "cn";

import PromotionBannerCard from "@/components/promotion-banner-card";

export default function PromotionBannerContainer({
  className,
}: {
  className?: string;
}) {
  return (
    <section className={cn(className)}>
      <PromotionBannerCard />
    </section>
  );
}
