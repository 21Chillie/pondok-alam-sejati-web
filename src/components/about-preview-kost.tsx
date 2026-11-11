"use client";

import { cn } from "cn";
import Image from "next/image";

import { useImagePreview } from "@/lib/hooks/use-image-preview";

export default function AboutPreviewKost({
  className,
}: {
  className?: string;
}) {
  const { currentImage } = useImagePreview();

  return (
    <div className={cn(className)}>
      <figure className="relative aspect-8/5">
        <Image
          className="object-cover"
          src={`/assets/images/${currentImage.src}`}
          alt={currentImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </figure>
    </div>
  );
}
