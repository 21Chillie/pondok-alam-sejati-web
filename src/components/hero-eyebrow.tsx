"use client";

import { motion } from "motion/react";

import { TextReveal } from "@/components/motion/text-reveal";
import { EASE_OUT } from "@/lib/ease";

export default function HeroEyebrow() {
  return (
    <div
      id="hero-eyebrow"
      className="flex items-center gap-2">
      <motion.div
        initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          scale: [1, 1.5, 1],
        }}
        transition={{
          y: {
            type: "spring",
            stiffness: 140,
            damping: 26,
            mass: 1.2,
            delay: 0.2,
          },
          opacity: { duration: 0.7, ease: EASE_OUT, delay: 0.2 },
          filter: { duration: 0.9, ease: EASE_OUT, delay: 0.2 },
          scale: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="size-1.5 rounded-full bg-success"
      />
      <TextReveal
        as="p"
        text="selamat datang di pondok alam sejati"
        className="text-xs text-muted-foreground uppercase sm:text-sm"
        stagger={0.04}
        delay={0.2}
      />
    </div>
  );
}
