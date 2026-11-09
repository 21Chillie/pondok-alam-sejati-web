import { cn } from "cn";

import HeroEyebrow from "@/components/hero-eyebrow";
import { TextReveal } from "@/components/motion/text-reveal";

export default function HeroContainer({ className }: { className?: string }) {
  return (
    <section
      id="hero"
      aria-label="hero title"
      className={cn("flex flex-col items-center gap-4", className)}>
      <div>
        <HeroEyebrow />
      </div>

      <div className="flex flex-col gap-4 text-center">
        <TextReveal
          as="h1"
          text={"Tempat pulang yang menenangkan"}
          className="font-serif text-3xl leading-[0.95] font-medium tracking-[-0.04em] text-balance text-primary sm:text-5xl"
          wordClassName={{ menenangkan: "italic text-accent" }}
        />

        <TextReveal
          text="Hunian sederhana, kenyamanan yang terasa istimewa."
          delay={0.9}
          stagger={0.05}
          blur={6}
          yOffset="20%"
          className="text-sm text-muted-foreground sm:text-base"
        />
      </div>
    </section>
  );
}
