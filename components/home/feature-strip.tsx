import { Bed, Car, Wifi, Utensils, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { featureStrip } from "@/data/amenities";

const icons = { bed: Bed, car: Car, wifi: Wifi, utensils: Utensils, users: Users };

export function FeatureStrip() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {featureStrip.map((feature) => {
            const Icon = icons[feature.icon];
            return (
              <div
                key={feature.title}
                className="relative flex items-center gap-3 rounded-3xl border border-border bg-surface p-5 shadow-card transition-transform hover:-translate-y-1"
              >
                {feature.badge && (
                  <span className="absolute right-4 top-4 rounded-full bg-brand-soft px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-brand-dark">
                    {feature.badge}
                  </span>
                )}
                <Icon className="h-8 w-8 shrink-0 text-brand-dark" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="text-sm font-semibold text-foreground leading-snug">{feature.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">{feature.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
