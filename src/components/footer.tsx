import { cn } from "cn";
import Link from "next/link";

export default function Footer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap justify-between gap-3 bg-secondary text-secondary-foreground",
        className
      )}>
      <p className="text-[11px] sm:text-xs">
        © 2026 Pondok Alam Sejati. Design with love by{" "}
        <Link
          className="underline transition-colors hover:text-primary"
          href="https://github.com/21Chillie"
          target="_blank"
          rel="noopener">
          Chillie.
        </Link>
      </p>

      <p className="text-[11px] sm:text-xs">
        Hunian nyaman. Hidup lebih tenang.
      </p>
    </div>
  );
}
