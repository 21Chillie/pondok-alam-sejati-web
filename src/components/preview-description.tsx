import { cn } from "cn";

import ButtonLink from "@/components/reusable/button-link";

export default function PreviewDescription({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn(className, "space-y-6")}>
      <div>
        <p className="mb-4 text-xs text-primary uppercase">
          sekilas pondok alam sejati
        </p>
        <h2 className="mb-3 font-serif text-2xl tracking-tight text-primary md:text-[32px]">
          Kenali tempat <span className="text-accent italic">pulang anda.</span>
        </h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          Lihat lebih dekat bangunan dan suasana di sekitar Pondok Alam Sejati.
          Karena memilih hunian bukan hanya soal kamar, tetapi juga tempat anda
          menjalani keseharian.
        </p>

        <div className="my-10 w-full border-t border-border"></div>

        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          Ingin melihat bagian dalam kamar Hubungi kami untuk meminta foto
          terbaru atau mengatur kunjungan langsung.
        </p>
      </div>

      <div>
        <ButtonLink
          buttonLink={
            "https://wa.me/6287862438067?text=Halo,+saya+ingin+mendapatkan+informasi+mengenai+foto+terbaru+kamar+serta+lingkungan+Pondok+Alam+Sejati.+Terima+kasih."
          }
          buttonText={"Jadwalkan kunjungan"}
        />
      </div>
    </div>
  );
}
