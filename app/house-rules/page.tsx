import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { houseRules, safetyNotes, cancellationSummary } from "@/data/policies";
import { property } from "@/data/property";

export const metadata: Metadata = {
  title: "House Rules",
  description: "House rules for guests staying at Timcy Lodge in Parklands, Cape Town.",
  alternates: { canonical: "/house-rules" },
};

export default function HouseRulesPage() {
  return (
    <Container className="py-14 sm:py-20 max-w-3xl">
      <SectionHeading eyebrow="Please read before your stay" title="House Rules" />

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
        <h2 className="text-sm font-semibold text-foreground">Check-in & check-out</h2>
        <p className="mt-2 text-sm text-muted">
          Check-in from {property.checkIn}, check-out by {property.checkOut}.
        </p>
      </div>

      <ul className="mt-8 space-y-3">
        {houseRules.map((rule) => (
          <li key={rule} className="flex items-start gap-3 text-sm text-foreground/85">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            {rule}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-sm font-semibold text-foreground">Safety & property notes</h2>
      <ul className="mt-3 space-y-2">
        {safetyNotes.map((note) => (
          <li key={note} className="text-sm text-muted">
            • {note}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-sm font-semibold text-foreground">Cancellations</h2>
      <p className="mt-2 text-sm text-muted">{cancellationSummary}</p>
    </Container>
  );
}
