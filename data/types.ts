export type GalleryCategory =
  | "exterior"
  | "bedroom"
  | "bathroom"
  | "lounge"
  | "kitchen"
  | "dining"
  | "outdoor"
  | "parking";

export interface PropertyImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  caption?: string;
  width: number;
  height: number;
}

export interface RoomAmenity {
  label: string;
}

export interface Room {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  guests: number;
  bedrooms: number;
  bedConfiguration: string;
  priceFromZAR: number;
  isEntireHouse: boolean;
  images: PropertyImage[];
  amenities: RoomAmenity[];
  featured: boolean;
}
