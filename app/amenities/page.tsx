import type { Metadata } from "next";
import { Bed, Car, Wifi, Utensils, Flower2, Wind } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { amenityGroups } from "@/data/amenities";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Everything included at Timcy Lodge in Parklands, Cape Town — comfortable bedrooms, a fully equipped kitchen, secure parking, free Wi-Fi and private outdoor space.",
  alternates: { canonical: "/amenities" },
};

const icons = { bed: Bed, car: Car, wifi: Wifi, utensils: Utensils, flower: Flower2, wind: Wind } as const;

export default function AmenitiesPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading
        eyebrow="Everything included"
        title="Amenities"
        description="Comfort and convenience across every room and shared space at Timcy Lodge."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {amenityGroups.map((group) => {
          const Icon = icons[group.icon as keyof typeof icons] ?? Bed;
          return (
            <div key={group.title} className="rounded-3xl border border-border bg-surface p-6 shadow-card">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h2 className="font-display text-xl text-foreground">{group.title}</h2>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
