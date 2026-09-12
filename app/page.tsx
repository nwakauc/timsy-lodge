import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { BookingSearchBar } from "@/components/booking/booking-search-bar";
import { FeatureStrip } from "@/components/home/feature-strip";
import { RoomsPreview } from "@/components/home/rooms-preview";
import { WhyTimcy } from "@/components/home/why-timcy";
import { GalleryStrip } from "@/components/gallery/gallery-strip";
import { Container } from "@/components/ui/container";
import { galleryImages } from "@/data/gallery";
import { property } from "@/data/property";
import { LodgingJsonLd } from "@/components/seo/lodging-json-ld";

export const metadata: Metadata = {
  title: "Accommodation in Parklands, Cape Town",
  description:
    "Timcy Lodge is a warm, boutique guest lodge in Parklands, Cape Town offering private rooms and whole-house stays — ideal for short stays, family accommodation and small events.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <LodgingJsonLd />
      <Hero />
      <Container className="-mt-8 sm:-mt-10">
        <BookingSearchBar />
      </Container>
      <FeatureStrip />
      <RoomsPreview />
      <WhyTimcy />
      <GalleryStrip images={galleryImages} />
      <span className="sr-only">{property.name} — {property.location.label}</span>
    </>
  );
}
