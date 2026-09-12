import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { EventEnquiryForm } from "@/components/events/event-enquiry-form";
import { eventInfo } from "@/data/events";
import { property } from "@/data/property";

export const metadata: Metadata = {
  title: "Host an Event",
  description: "Host a small private event at Timcy Lodge in Parklands, Cape Town — birthdays, bridal preparations, baby showers and small gatherings.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading
        eyebrow="Celebrate with us"
        title="Host your event at Timcy Lodge"
        description={`A warm, private setting in ${property.location.label} for your next small gathering.`}
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-sm font-semibold text-foreground">What we can host</h2>
          <ul className="mt-3 space-y-2">
            {eventInfo.eventTypes.map((type) => (
              <li key={type} className="flex items-center gap-2.5 text-sm text-foreground/85">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {type}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl bg-surface-soft p-5">
            <p className="text-sm font-semibold text-foreground">Pricing</p>
            <p className="mt-1 text-sm text-muted">{eventInfo.priceNote}</p>
          </div>

          <p className="mt-6 text-sm text-muted">{eventInfo.approvalNote}</p>
        </div>

        <EventEnquiryForm />
      </div>
    </Container>
  );
}
