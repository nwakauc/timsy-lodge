import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center mx-auto", "max-w-2xl", className)}>
      {eyebrow && <p className="text-sm font-semibold tracking-wide text-brand-dark mb-2">{eyebrow}</p>}
      <h2 className="font-display text-3xl sm:text-4xl text-foreground leading-tight">{title}</h2>
      {description && <p className="mt-3 text-muted text-base sm:text-lg">{description}</p>}
    </div>
  );
}
