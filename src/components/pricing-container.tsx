"use client";

import { cn } from "cn";

import { usePriceSelector } from "@/lib/hooks/use-price-selector";

import { Tabs, TabsList, TabsTrigger } from "./motion/tabs";
import PricingCard from "./pricing-card";

export default function PricingContainer({
  className,
}: {
  className?: string;
}) {
  const { changePricePeriod, roomPackages, pricePeriod } = usePriceSelector();

  return (
    <section className={cn("space-y-6", className)}>
      <header className="flex flex-wrap items-end justify-between gap-12 max-md:gap-8">
        <div>
          <p className="mb-4 text-xs text-primary uppercase">
            pilihan harga & kamar
          </p>
          <h2 className="mb-3 font-serif text-2xl tracking-tight text-primary md:text-[32px]">
            Ruang yang pas,{" "}
            <span className="text-accent italic">harga yang bersahabat</span>
          </h2>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            Beberapa pilihan kamar untuk kebutuhan berbeda. Pilih periode sewa
            dan bandingkan fasilitasnya.
          </p>
        </div>

        <div>
          <Tabs
            defaultValue="yearly"
            variant="pill">
            <TabsList className="rounded-none border border-border bg-secondary">
              <TabsTrigger
                type="button"
                onClick={() => changePricePeriod("month")}
                value="monthly"
                className="cursor-pointer rounded-none">
                Bulanan
              </TabsTrigger>
              <TabsTrigger
                type="button"
                onClick={() => changePricePeriod("year")}
                value="yearly"
                className="cursor-pointer rounded-none">
                Tahunan
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {roomPackages.map((p) => {
          if (!p.monthlyPackageAvailable && pricePeriod === "month")
            return null;

          return (
            <PricingCard
              key={p.roomType}
              pricePeriod={pricePeriod}
              {...p}
            />
          );
        })}
      </div>
    </section>
  );
}
