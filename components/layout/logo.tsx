import Link from "next/link";
import { Palmtree } from "lucide-react";
import { property } from "@/data/property";
import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 group", className)} aria-label={`${property.name} home`}>
      <Palmtree className="h-9 w-9 text-brand shrink-0" strokeWidth={1.5} aria-hidden />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-light tracking-[0.35em] uppercase",
            dark ? "text-white" : "text-foreground"
          )}
        >
          {property.wordmark.line1}
          <span className="block font-semibold tracking-[0.3em] text-brand-dark">{property.wordmark.line2}</span>
        </span>
        <span className={cn("mt-1.5 text-[0.6rem] font-medium tracking-[0.25em] uppercase", dark ? "text-white/70" : "text-muted")}>
          {property.location.label}
        </span>
      </span>
    </Link>
  );
}
