import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { getPaymentProvider } from "@/lib/booking/payment-provider";

export const metadata: Metadata = {
  title: "Checkout Information",
  description: "How booking requests and payment work at Timcy Lodge.",
  alternates: { canonical: "/checkout" },
};

export default function CheckoutInfoPage() {
  const paymentProvider = getPaymentProvider();

  return (
    <Container className="py-14 sm:py-20 max-w-2xl">
      <SectionHeading eyebrow="Booking process" title="Checkout & payment" />
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-foreground/85">
        {paymentProvider.isConfigured ? (
          <p>Online payment is available at checkout once you&apos;ve confirmed your stay details.</p>
        ) : (
          <>
            <p>
              Timcy Lodge doesn&apos;t yet take online card payment through this website. Instead, when you
              complete the booking steps, you&apos;ll send us a booking request with your stay details and
              guest information.
            </p>
            <p>We&apos;ll confirm availability and share payment options directly with you by email or WhatsApp.</p>
          </>
        )}
        <p>No payment is taken automatically, and no booking is guaranteed until you receive confirmation from us.</p>
      </div>
      <div className="mt-8">
        <Button href="/book">Start a booking request</Button>
      </div>
    </Container>
  );
}
