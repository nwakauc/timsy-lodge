import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { property } from "@/data/property";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for booking a stay or event at Timcy Lodge.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Container className="py-14 sm:py-20 max-w-3xl">
      <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/85">
        <p><span className="font-medium text-foreground">Last updated: 12 September 2026.</span> These terms apply to enquiries, stays and events arranged with {property.name}.</p>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Bookings</h2>
          <p>
            All bookings made through this website are requests, subject to confirmation by{" "}
            {property.name}. A booking is only confirmed once you receive confirmation from us directly.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Availability, rates and payment</h2>
          <p>
            Calendar availability and displayed prices are guides only and may change. Your requested dates,
            rate, payment arrangements and cancellation terms are confirmed directly with you before a stay
            is reserved. A request made on WhatsApp is not an instant or guaranteed booking.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Occupancy</h2>
          <p>
            Maximum guest numbers per room and for the entire house must be respected as listed on each
            accommodation page. Additional guests beyond the stated capacity are not permitted without
            prior arrangement.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">House rules</h2>
          <p>
            All guests are expected to comply with our{" "}
            <a href="/house-rules" className="text-brand-dark underline">
              house rules
            </a>{" "}
            during their stay.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Events</h2>
          <p>Event bookings are subject to separate approval, additional terms and property capacity.</p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Changes and applicable law</h2>
          <p>We may update these terms from time to time. These terms are governed by the laws of South Africa.</p>
        </div>
      </div>
    </Container>
  );
}
