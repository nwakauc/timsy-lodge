import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { BookingWizardParams } from "@/components/booking/booking-wizard-params";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Check availability and request a booking at Timcy Lodge in Parklands, Cape Town.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <Container className="py-14 sm:py-20 max-w-4xl">
      <SectionHeading eyebrow="Book your stay" title="Check availability" description="Request a booking in a few quick steps." />
      <div className="mt-10">
        {/* The prerendered HTML carries the full form; the URL prefill applies on hydration. */}
        <Suspense fallback={<BookingWizard />}>
          <BookingWizardParams />
        </Suspense>
      </div>
    </Container>
  );
}
