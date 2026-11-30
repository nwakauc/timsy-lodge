"use client";

import { useSearchParams } from "next/navigation";
import { BookingWizard } from "./booking-wizard";

/**
 * Reads the booking prefill values from the URL on the client.
 *
 * Reading them server-side via `searchParams` forced /book to render at
 * request time, which is the one code path the Cloudflare Workers runtime
 * fails on: metadata generation throws there, so the page shipped with no
 * title, canonical or icon and the RSC stream aborted. Prerendering the page
 * and prefilling on the client keeps the same URL contract.
 */
export function BookingWizardParams() {
  const params = useSearchParams();
  const guests = params.get("guests");

  return (
    <BookingWizard
      initialCheckIn={params.get("checkIn") ?? undefined}
      initialCheckOut={params.get("checkOut") ?? undefined}
      initialGuests={guests ? Number(guests) : undefined}
      initialAccommodation={params.get("accommodation") ?? undefined}
    />
  );
}
