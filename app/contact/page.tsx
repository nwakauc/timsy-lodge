import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { Button } from "@/components/ui/button";
import { property } from "@/data/property";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Timcy Lodge in Parklands, Cape Town — by phone, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading eyebrow="Get in touch" title="Contact Timcy Lodge" description="We're happy to help with questions before you book." />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <a href={`tel:${property.contact.phone.replace(/\s+/g, "")}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <Phone className="h-5 w-5 text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-foreground">Phone</p>
              <p className="text-sm text-muted">{property.contact.phone}</p>
            </div>
          </a>
          <a href={`mailto:${property.contact.email}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <Mail className="h-5 w-5 text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-foreground">Email</p>
              <p className="text-sm text-muted break-all">{property.contact.email}</p>
            </div>
          </a>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <MapPin className="h-5 w-5 text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-foreground">Location</p>
              <p className="text-sm text-muted">{property.location.label}</p>
            </div>
          </div>
          <Button href={whatsappHref()} variant="secondary" className="w-full">
            Message on WhatsApp
          </Button>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}
