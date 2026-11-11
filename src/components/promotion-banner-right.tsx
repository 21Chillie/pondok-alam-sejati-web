import { cn } from "cn";
import Image from "next/image";

export default function PromotionBannerRight({
  className,
}: {
  className?: string;
}) {
  const imageUrl = "/assets/images/bagian-depan-2.webp";

  return (
    <div className={cn("relative h-full", className)}>
      <figure className="group relative h-full w-full overflow-hidden max-md:aspect-video">
        <Image
          className="scale-110 object-cover lg:scale-100"
          src={imageUrl}
          alt="bagian depan pondok alam sejati"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </figure>

      <div className="absolute top-3 right-3 z-3 flex flex-col items-center border border-white bg-secondary px-2.5 py-2.5 text-secondary-foreground shadow-[0_3px_15px_#2c1f1310] backdrop-blur-[14px]">
        <span className="text-[9px] leading-4 font-medium tracking-[2px] uppercase">
          harga mulai
        </span>
        <strong className="font-serif text-2xl leading-[1.45] font-extrabold lg:text-[27px]">
          <small className="font-sans text-xs font-normal">Rp</small> 750.000
        </strong>
      </div>
    </div>
  );
}
