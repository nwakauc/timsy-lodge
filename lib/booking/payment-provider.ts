import type { PaymentProvider, PaymentProviderId } from "./types";

/**
 * Payment provider abstraction. Set PAYMENT_PROVIDER env var to "paystack" | "peach" | "stripe"
 * and implement the corresponding `initiate` call once credentials are available.
 * Until then this resolves to the "none" provider and the booking flow uses a
 * request-based ("Send Booking Request") call to action instead of taking payment.
 */
const configuredProvider = (process.env.NEXT_PUBLIC_PAYMENT_PROVIDER as PaymentProviderId) || "none";

const noopProvider: PaymentProvider = {
  id: "none",
  isConfigured: false,
  async initiate() {
    return {};
  },
};

const providers: Record<PaymentProviderId, PaymentProvider> = {
  none: noopProvider,
  paystack: { ...noopProvider, id: "paystack" },
  peach: { ...noopProvider, id: "peach" },
  stripe: { ...noopProvider, id: "stripe" },
};

export function getPaymentProvider(): PaymentProvider {
  return providers[configuredProvider] ?? noopProvider;
}
