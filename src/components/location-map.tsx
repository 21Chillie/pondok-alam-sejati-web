import { cn } from "cn";
import { ArrowRight } from "lucide-react";

export default function LocationMap({ className }: { className?: string }) {
  const googleMapsUrl = "https://share.google/gSsbIU4MDEhkrMKWh";
  const googleMapsEmbedUrl =
    "https://www.google.com/maps?q=Pondok%20Alam%20Sejati&output=embed";

  return (
    <aside
      className={cn(
        className,
        "min-w-0 border border-[#e3dacb] bg-[#f2ede4] p-3 sm:p-4"
      )}
      aria-labelledby="location-heading">
      <div className="relative h-[260px] w-full max-w-full overflow-hidden bg-accent/30 sm:h-[320px] lg:h-[360px] xl:h-[400px]">
        <iframe
          src={googleMapsEmbedUrl}
          title="Lokasi Pondok Alam Sejati di Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full max-w-full min-w-0 border-0"
          allowFullScreen
        />
      </div>
      <div className="flex flex-col justify-between gap-4 px-1 pt-4 sm:flex-row sm:items-end sm:px-2 sm:pt-5">
        <div>
          <p className="text-[9px] font-semibold tracking-[1.7px] text-[#8c7c69]">
            LOKASI KOST
          </p>
          <h3
            id="location-heading"
            className="mt-1.5 font-serif text-xl font-normal text-[#503e2f] sm:text-2xl">
            Pondok Alam Sejati
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[#928573]">
            Buka pin untuk melihat alamat dan petunjuk arah.
          </p>
        </div>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className={`flex min-h-11 shrink-0 items-center justify-between gap-5 border border-[#b6a189] px-4 py-3 text-[11px] transition-colors hover:bg-[#e7ddce]`}>
          Buka Google Maps <ArrowRight className="size-4" />
        </a>
      </div>
    </aside>
  );
}
