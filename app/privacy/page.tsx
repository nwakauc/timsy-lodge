import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { property } from "@/data/property";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Timcy Lodge collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Container className="py-14 sm:py-20 max-w-3xl prose-sm">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/85">
        <p>
          <span className="font-medium text-foreground">Last updated: 12 September 2026.</span> This policy explains how {property.name} handles personal information when you enquire about a stay, event or the property.
        </p>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Information we collect</h2>
          <p>
            When you choose to contact us, we may receive the details you provide, including your name,
            email address, phone number, requested dates, guest numbers and any message or special request.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">How we use your information</h2>
          <p>
            We use it to respond to your enquiry, check availability, manage a confirmed stay or event,
            communicate important booking information and meet applicable legal or accounting obligations.
            We do not sell your personal information or use it for third-party marketing.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">WhatsApp and third parties</h2>
          <p>
            Booking and enquiry requests are completed through WhatsApp. Messages sent through WhatsApp are
            also handled under WhatsApp&apos;s own privacy terms. We may share only the information necessary
            to fulfil a confirmed booking with service providers where required, such as payment providers
            or accommodation platforms.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Security and retention</h2>
          <p>
            We take reasonable steps to keep personal information secure and retain it only for as long as
            needed for the purposes described above or where the law requires us to keep it.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Your choices</h2>
          <p>
            You may ask us to access, correct or delete personal information we hold about you, subject to
            any legal obligations that require us to retain it. Contact us using the details below.
          </p>
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground mb-2">Contact</h2>
          <p>
            Questions about this policy can be sent to{" "}
            <a href={`mailto:${property.contact.email}`} className="text-brand-dark underline">
              {property.contact.email}
            </a>
            .
          </p>
        </div>
        <p className="text-xs text-muted">We may update this policy from time to time. The current version will always be published on this page.</p>
      </div>
    </Container>
  );
}
