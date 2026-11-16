import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ButtonLink({
  buttonLink,
  buttonText,
  className,
}: {
  className?: string;
  buttonText: string;
  buttonLink: string;
}) {
  return (
    <Link
      href={buttonLink}
      target="_blank"
      rel="noopener"
      className={cn(
        className,
        "group flex w-fit flex-col gap-3 text-foreground"
      )}>
      <div className="flex items-center gap-4 transition-colors group-hover:text-accent">
        <span>{buttonText}</span>
        <ArrowRight className="size-4 transition-transform group-hover:-rotate-45" />
      </div>
      <div className="w-[20%] border-t border-accent transition-all group-hover:w-full"></div>
    </Link>
  );
}
