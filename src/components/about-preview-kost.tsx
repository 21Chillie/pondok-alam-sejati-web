"use client";

import { cn } from "cn";
import Image from "next/image";

import {
  ImageViewer,
  ImageViewerCaption,
  ImageViewerClose,
  ImageViewerContent,
  ImageViewerCounter,
  ImageViewerThumbnail,
} from "@/components/motion/morphing-lightbox";
import { useImagePreview } from "@/lib/hooks/use-image-preview";
import { ImageId } from "@/types/global.type";

export default function AboutPreviewKost({
  className,
}: {
  className?: string;
}) {
  const { currentImage, images, changeCurrentImage } = useImagePreview();

  return (
    <div className={cn("w-full", className)}>
      <figure className="group relative aspect-8/5 max-h-90 w-full overflow-hidden">
        <ImageViewer
          images={images}
          label="Collected photographs">
          <ImageViewerThumbnail
            imageId={currentImage.id}
            className="absolute inset-0 w-full cursor-zoom-in rounded-none transition-transform duration-500 group-hover:scale-110"
            imageClassName="h-full w-full object-cover"
          />

          <ImageViewerContent
            header={
              <>
                <ImageViewerCounter />
                <ImageViewerClose />
              </>
            }>
            {/*<ImageViewerPrevious />*/}
            <ImageViewerCaption className="hidden md:block" />
            {/*<ImageViewerNext />*/}
          </ImageViewerContent>
        </ImageViewer>

        <div className="absolute right-3 bottom-3 cursor-zoom-in bg-secondary px-3 py-2 text-[10px] text-primary">
          <p>Perbesar Foto</p>
        </div>
      </figure>

      <div className="my-6 flex flex-col gap-4">
        <header>
          <h3 className="mb-2 font-serif text-xl font-medium tracking-tight text-primary">
            {currentImage.alt}
          </h3>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            {currentImage.caption}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4">
          {images.map(({ id, alt, src }) => {
            return (
              <button
                className={`flex cursor-pointer items-center gap-2 border border-accent/70 p-2 transition-colors hover:bg-secondary ${id === currentImage.id && "bg-secondary"}`}
                type="button"
                key={id}
                onClick={() => changeCurrentImage(id as ImageId)}>
                <figure className="relative size-12">
                  <Image
                    className="object-cover"
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
                  />
                </figure>

                <span className="text-xs">{alt}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
