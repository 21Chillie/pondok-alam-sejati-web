import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import {
  AirVent,
  Archive,
  ArrowRight,
  Bath,
  BedDouble,
  Wifi,
} from "lucide-react";
import Link from "next/link";

import Leaf from "@/components/reusable/leaf";
import { buttonVariants } from "@/components/ui/button";

const amenities = [
  { icon: <BedDouble className="size-5 text-accent" />, label: "Tempat Tidur" },
  { icon: <Archive className="size-5 text-accent" />, label: "Lemari" },
  {
    icon: <AirVent className="size-5 text-accent" />,
    label: "AC / Kipas Angin",
  },
  { icon: <Bath className="size-5 text-accent" />, label: "WC Dalam" },
  { icon: <Wifi className="size-5 text-accent" />, label: "Free Wifi" },
];
export default function PromotionBannerLeft() {
  return (
    <div className="relative overflow-hidden bg-secondary p-6 text-secondary-foreground">
      <Leaf className="absolute -top-15 -left-10 size-40 rotate-105 text-accent opacity-[0.13] max-sm:size-36" />

      <div className="mb-3 flex items-center gap-2 sm:gap-3">
        <div className="h-[1.2px] w-4 bg-primary sm:w-8" />
        <p className="text-[10px] tracking-wider uppercase">terima kost</p>

        <div className="size-0.5 rounded-full bg-primary" />
        <p className="text-[10px] tracking-wider uppercase">putra / putri</p>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-serif text-2xl font-medium tracking-tight capitalize sm:text-3xl md:text-4xl xl:text-5xl">
          Pondok <em>alam sejati</em>
        </h3>

        <p className="text-sm text-secondary-foreground/80 capitalize lg:text-base">
          hunian strategis, nyaman, dan murah
        </p>
      </div>

      <div className="my-8 flex flex-wrap items-start gap-5">
        {amenities.map(({ icon, label }) => {
          return (
            <div
              key={label}
              className="flex flex-col items-center gap-2 lg:flex-row">
              {icon} <span className="text-[11px] capitalize">{label}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link
          href="https://wa.me/6287862438067"
          target="_blank"
          rel="noopener"
          className={buttonVariants({
            variant: "default",
            size: "lg",
            className: "py-6 px-4 group space-x-4",
          })}>
          <div className="flex items-center gap-2">
            <SiWhatsapp className="size-4" />
            <span>0878 6243 8067</span>
          </div>
          <ArrowRight className="size-4 transition-transform group-hover:rotate-45" />
        </Link>
      </div>
    </div>
  );
}
