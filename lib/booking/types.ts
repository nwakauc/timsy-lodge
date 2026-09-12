export type AccommodationId = "master-bedroom" | "blue-room" | "white-room" | "entire-house" | "any";

export interface AvailabilitySearchParams {
  checkIn: Date;
  checkOut: Date;
  guests: number;
  accommodationId: AccommodationId;
}

export interface AvailabilityResult {
  accommodationId: Exclude<AccommodationId, "any">;
  available: boolean;
  priceFromZAR: number;
  nights: number;
  totalZAR: number;
}

export interface GuestDetails {
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  guests: number;
  message?: string;
}

export interface PriceBreakdown {
  nightlyRateZAR: number;
  nights: number;
  subtotalZAR: number;
  cleaningFeeZAR: number;
  discountZAR: number;
  totalZAR: number;
}

export interface BookingRequestInput {
  accommodationId: Exclude<AccommodationId, "any">;
  checkIn: Date;
  checkOut: Date;
  guest: GuestDetails;
  price: PriceBreakdown;
}

export type BookingRequestStatus = "pending_review" | "confirmed" | "failed";

export interface BookingRequestResult {
  status: BookingRequestStatus;
  reference: string;
  message: string;
}

/**
 * Payment provider abstraction. When PAYMENT_PROVIDER is unset, the UI falls
 * back to a "Send Booking Request" flow instead of attempting to charge a card.
 */
export type PaymentProviderId = "paystack" | "peach" | "stripe" | "none";

export interface PaymentProvider {
  id: PaymentProviderId;
  isConfigured: boolean;
  initiate: (input: BookingRequestInput) => Promise<{ redirectUrl?: string }>;
}
