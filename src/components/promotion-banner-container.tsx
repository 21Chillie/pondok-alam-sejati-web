import { cn } from "cn";

import PromotionBannerLeft from "@/components/promotion-banner-left";

export default function PromotionBannerContainer({
  className,
}: {
  className?: string;
}) {
  return (
    <section
      id="promotion-banner"
      className={cn(
        "grid grid-cols-1 border border-border md:grid-cols-2",
        className
      )}>
      <PromotionBannerLeft />
    </section>
  );
}
