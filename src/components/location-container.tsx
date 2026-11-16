import { cn } from "cn";

import LocationMap from "@/components/location-map";
import ButtonLink from "@/components/reusable/button-link";

export default function LocationContainer({
  className,
}: {
  className?: string;
}) {
  return (
    <section
      className={cn(
        className,
        "grid grid-cols-1 gap-12 md:grid-cols-6 lg:grid-cols-5"
      )}>
      <header className="md:col-span-3 lg:col-span-2">
        <p className="mb-4 text-xs text-primary uppercase">
          kenyamanan dimulai di sini
        </p>
        <h2 className="mb-3 font-serif text-2xl tracking-tight text-primary md:text-[32px]">
          Rumah baru anda{" "}
          <span className="text-accent italic">tinggal selangkah lagi.</span>
        </h2>
        <div className="my-10 w-full border-t border-border"></div>

        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          Tanyakan ketersediaan kamar dan temukan hunian yang pas untuk
          keseharian anda.
        </p>

        <div className="my-8">
          <ButtonLink
            buttonLink={
              "https://wa.me/6287862438067?text=Halo,+saya+ingin+menanyakan+informasi+mengenai+ketersediaan+kamar+di+Pondok+Alam+Sejati.+Apakah+saat+ini+tersedia+kamar+yang+dapat+disewa?+Terima+kasih."
            }
            buttonText={"Hubungi via Whatsapp"}
          />
        </div>
      </header>

      <LocationMap className="md:col-span-3 lg:col-span-3" />
    </section>
  );
}
