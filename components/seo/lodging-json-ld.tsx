import { property } from "@/data/property";
import { rooms } from "@/data/rooms";

export function LodgingJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: property.name,
    description: property.positioning,
    url: property.siteUrl,
    telephone: property.contact.phone,
    email: property.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location.suburb,
      addressRegion: property.location.region,
      addressCountry: "ZA",
    },
    makesOffer: rooms.map((room) => ({
      "@type": "Offer",
      name: room.name,
      description: room.shortDescription,
      priceCurrency: "ZAR",
      price: room.priceFromZAR,
      availability: "https://schema.org/InStock",
    })),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Secure Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Fully Equipped Kitchen", value: true },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
