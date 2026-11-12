import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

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
        <Link
          href="#"
          className="group flex w-fit flex-col gap-3 text-foreground">
          <div className="flex items-center gap-4 transition-colors group-hover:text-accent">
            <span>Jadwalkan kunjungan</span>
            <ArrowRight className="size-4 transition-transform group-hover:-rotate-45" />
          </div>
          <div className="w-[20%] border-t border-accent transition-all group-hover:w-full"></div>
        </Link>
      </div>
    </div>
  );
}
