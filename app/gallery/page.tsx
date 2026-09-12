import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of Timcy Lodge — bedrooms, lounge, kitchen, bathrooms and outdoor spaces in Parklands, Cape Town.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading eyebrow="Explore Timcy Lodge" title="Gallery" description="A full look at the lodge, room by room." />
      <div className="mt-10">
        <GalleryGrid images={galleryImages} />
      </div>
    </Container>
  );
}
