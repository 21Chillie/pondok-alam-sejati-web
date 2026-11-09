"use client";

import { cn } from "cn";
import { motion } from "motion/react";

import PromotionBannerLeft from "@/components/promotion-banner-left";
import PromotionBannerRight from "@/components/promotion-banner-right";

export default function PromotionBannerCard({
  className,
}: {
  className?: string;
}) {
  return (
    <motion.div
      id="promotion-banner"
      variants={{
        rest: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      className={cn(
        "grid grid-cols-1 border border-border md:grid-cols-2",
        className
      )}
      initial="rest"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}>
      <PromotionBannerLeft />
      <PromotionBannerRight />
    </motion.div>
  );
}
