import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function About({ className }: { className?: string }) {
  return (
    <div className={cn(className, "space-y-6")}>
      <div>
        <p className="mb-4 text-xs text-primary uppercase">
          sekilas pondok alam sejati
        </p>
        <h2 className="mb-3 font-serif text-2xl tracking-tight text-primary md:text-[32px]">
          Kenali tempat <span className="text-accent italic">pulang anda.</span>
        </h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
          Lihat lebih dekat bangunan dan suasana di sekitar Pondok Alam Sejati.
          Karena memilih hunian bukan hanya soal kamar, tetapi juga tempat anda
          menjalani keseharian.
        </p>

        <div className="my-6 w-full border-t border-border"></div>

        <p className="text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
          Ingin melihat bagian dalam kamar Hubungi kami untuk meminta foto
          terbaru autau mengatur kunjungan langsung.
        </p>
      </div>

      <div>
        <Link
          href="#"
          className="group flex flex-col gap-3 text-foreground">
          <div className="flex items-center gap-4 transition-colors group-hover:text-accent">
            <span>Jadwalkan kunjungan</span>
            <ArrowRight className="size-4 transition-transform group-hover:-rotate-45" />
          </div>
          <div className="w-[13%] border-t border-accent transition-all group-hover:w-[50%] lg:group-hover:w-[40%]"></div>
        </Link>
      </div>
    </div>
  );
}
