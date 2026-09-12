import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BookingWizard } from "@/components/booking/booking-wizard";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Check availability and request a booking at Timcy Lodge in Parklands, Cape Town.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ checkIn?: string; checkOut?: string; guests?: string; accommodation?: string }>;
}) {
  const params = await searchParams;

  return (
    <Container className="py-14 sm:py-20 max-w-4xl">
      <SectionHeading eyebrow="Book your stay" title="Check availability" description="Request a booking in a few quick steps." />
      <div className="mt-10">
        <BookingWizard
          initialCheckIn={params.checkIn}
          initialCheckOut={params.checkOut}
          initialGuests={params.guests ? Number(params.guests) : undefined}
          initialAccommodation={params.accommodation}
        />
      </div>
    </Container>
  );
}
