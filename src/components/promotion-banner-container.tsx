import { cn } from "cn";

import PromotionBannerCard from "@/components/promotion-banner-card";

export default function PromotionBannerContainer({
  className,
}: {
  className?: string;
}) {
  return (
    <section className={cn("space-y-4", className)}>
      <PromotionBannerCard />

      <div className="flex items-center justify-between gap-6">
        <p className="text-xs text-muted-foreground/85 uppercase">
          RUANG UNTUK BERISTIRAHAT. TEMPAT UNTUK BERTUMBUH.
        </p>

        <div className="flex shrink-0 items-center gap-1">
          <div className="size-1 rounded-full bg-success"></div>
          <p className="text-xs text-muted-foreground">Tersedia untuk disewa</p>
        </div>
      </div>
    </section>
  );
}
