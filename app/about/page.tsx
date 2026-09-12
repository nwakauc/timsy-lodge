import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { property } from "@/data/property";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Timcy Lodge, a boutique guest lodge in Parklands, Cape Town offering a warm, residential alternative to hotel stays.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading eyebrow="About us" title="About Timcy Lodge" />
          <p className="mt-5 text-base leading-relaxed text-foreground/90">{property.positioning}</p>
          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            Set in the quiet, leafy suburb of Parklands on Cape Town&apos;s West Coast, Timcy Lodge was
            created for guests who want more than a hotel room — a private, comfortable home base with
            secure parking, a full kitchen and space to relax, whether you&apos;re here alone, as a couple,
            or with family and friends.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            You can book a single room or take over the entire house for exclusive use — either way,
            you&apos;ll be treated like family.
          </p>
          <div className="mt-8">
            <Button href="/rooms">View our rooms</Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
          <Image
            src="/images/hero/exterior-sunset.jpg"
            alt="Timcy Lodge exterior in Parklands, Cape Town"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Container>
  );
}
