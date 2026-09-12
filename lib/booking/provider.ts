import type {
  AvailabilitySearchParams,
  AvailabilityResult,
  BookingRequestInput,
  BookingRequestResult,
} from "./types";

/**
 * Availability/booking provider contract. Swap `mockProvider` for a real
 * integration (own API, Airbnb, Booking.com) by implementing this interface
 * and updating `getBookingProvider` below — no UI changes required.
 */
export interface BookingProvider {
  checkAvailability: (params: AvailabilitySearchParams) => Promise<AvailabilityResult[]>;
  submitBookingRequest: (input: BookingRequestInput) => Promise<BookingRequestResult>;
}

import { mockProvider } from "./mock-provider";

export function getBookingProvider(): BookingProvider {
  return mockProvider;
}
