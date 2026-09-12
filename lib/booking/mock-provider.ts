import { rooms } from "@/data/rooms";
import { nightsBetween } from "@/lib/utils";
import type { BookingProvider } from "./provider";
import type {
  AccommodationId,
  AvailabilityResult,
  AvailabilitySearchParams,
  BookingRequestResult,
} from "./types";

/**
 * Local mock implementation used until a real booking API is connected.
 * Availability here is simulated (no persistent calendar) — it deterministically
 * "blocks" a few date patterns purely to demonstrate the unavailable state in the UI.
 */
function isSimulatedUnavailable(accommodationId: AccommodationId, checkIn: Date) {
  const day = checkIn.getDate();
  if (accommodationId === "entire-house") return day % 13 === 0;
  return false;
}

export const mockProvider: BookingProvider = {
  async checkAvailability(params: AvailabilitySearchParams): Promise<AvailabilityResult[]> {
    const nights = nightsBetween(params.checkIn, params.checkOut);
    const targets =
      params.accommodationId === "any"
        ? rooms.map((r) => r.slug as Exclude<AccommodationId, "any">)
        : [params.accommodationId as Exclude<AccommodationId, "any">];

    await new Promise((resolve) => setTimeout(resolve, 250));

    return targets.map((slug) => {
      const room = rooms.find((r) => r.slug === slug)!;
      const available =
        room.guests >= params.guests || room.isEntireHouse
          ? !isSimulatedUnavailable(slug, params.checkIn)
          : false;
      const finalAvailable =
        (room.isEntireHouse ? params.guests <= room.guests : params.guests <= room.guests) &&
        available;

      return {
        accommodationId: slug,
        available: finalAvailable,
        priceFromZAR: room.priceFromZAR,
        nights,
        totalZAR: room.priceFromZAR * nights,
      };
    });
  },

  async submitBookingRequest(): Promise<BookingRequestResult> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const reference = `TL-${Date.now().toString(36).toUpperCase()}`;
    return {
      status: "pending_review",
      reference,
      message:
        "Thank you — your booking request has been received. Timcy Lodge will confirm availability and next steps by email or WhatsApp shortly.",
    };
  },
};
