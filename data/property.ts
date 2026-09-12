/**
 * Central property/site configuration.
 * Central contact and property details used across the site.
 */

export const property = {
  name: "Timcy Lodge",
  wordmark: {
    line1: "TIMCY",
    line2: "LODGE",
  },
  tagline: "Your home away from home in the heart of Parklands.",
  positioning:
    "A warm, boutique guest lodge in Parklands, Cape Town, offering private rooms and whole-house stays for families, couples and small groups.",
  location: {
    suburb: "Parklands",
    city: "Cape Town",
    region: "Western Cape",
    country: "South Africa",
    label: "Parklands, Cape Town",
    addressLine: "Parklands, Cape Town, South Africa",
  },
  contact: {
    phone: "+27 73 388 7775",
    email: "timcyglobalhq@gmail.com",
    // WhatsApp number in international format, no spaces/symbols, read from env with this as fallback.
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "27733887775",
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
  },
  capacity: {
    bedrooms: 3,
    maxGuestsWholeHouse: 6,
    parkingSpaces: 5,
  },
  checkIn: "14:00",
  checkOut: "10:00",
  currency: "ZAR",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.timcylodge.co.za",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
] as const;

export const footerLinks = {
  stay: [
    { label: "Rooms", href: "/rooms" },
    { label: "Entire House", href: "/rooms/entire-house" },
    { label: "Amenities", href: "/amenities" },
    { label: "Gallery", href: "/gallery" },
  ],
  property: [
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "Contact", href: "/contact" },
    { label: "House Rules", href: "/house-rules" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;
