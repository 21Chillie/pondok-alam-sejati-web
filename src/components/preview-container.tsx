import { cn } from "cn";

import PreviewDescription from "@/components/preview-description";
import PreviewGallery from "@/components/preview-gallery";

export default function PreviewContainer({
  className,
}: {
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grid grid-cols-1 gap-12 md:grid-cols-6 lg:grid-cols-5",
        className
      )}>
      <PreviewDescription className="md:col-span-3 lg:col-span-2" />
      <PreviewGallery className="md:col-span-3 lg:col-span-3" />
    </section>
  );
}
