import type { PropertyImage } from "./types";

/**
 * Full property photo gallery, shown on /gallery and previewed on the homepage.
 * Add new photos here — every card and the lightbox read from this single list.
 */
export const galleryImages: PropertyImage[] = [
  { src: "/images/hero/exterior-sunset.jpg", alt: "Timcy Lodge exterior at sunset with palm trees", category: "exterior", caption: "Timcy Lodge at sunset", width: 1920, height: 1267 },
  { src: "/images/gallery/driveway-parking.jpg", alt: "Secure paved driveway and covered parking", category: "parking", caption: "Secure driveway & parking", width: 1920, height: 1535 },
  { src: "/images/rooms/master-2.jpg", alt: "Master Room with ornate gold headboard", category: "bedroom", caption: "Master Room", width: 1920, height: 1259 },
  { src: "/images/rooms/master-3.jpg", alt: "Master Room wardrobe and TV area", category: "bedroom", caption: "Master Room", width: 1920, height: 1249 },
  { src: "/images/rooms/blue-1.jpg", alt: "Blue Room with navy velvet headboard", category: "bedroom", caption: "Blue Room", width: 1920, height: 1239 },
  { src: "/images/rooms/white-1.jpg", alt: "White Room with ivory carved headboard", category: "bedroom", caption: "White Room", width: 1902, height: 1920 },
  { src: "/images/gallery/living-room-tv.jpg", alt: "Living room with sofa, armchairs and wall-mounted TV", category: "lounge", caption: "Living room", width: 1920, height: 1242 },
  { src: "/images/gallery/lounge-formal.jpg", alt: "Formal lounge seating area", category: "lounge", caption: "Lounge", width: 1920, height: 1239 },
  { src: "/images/gallery/dining-room.jpg", alt: "Dining room with table seating six", category: "dining", caption: "Dining room", width: 1920, height: 1239 },
  { src: "/images/amenities/kitchen.jpg", alt: "Fully equipped kitchen with island and appliances", category: "kitchen", caption: "Kitchen", width: 1920, height: 1243 },
  { src: "/images/gallery/bathroom-tub.jpg", alt: "Bathroom with bathtub and pedestal basin", category: "bathroom", caption: "Bathroom", width: 1366, height: 1920 },
  { src: "/images/gallery/bathroom-shower.jpg", alt: "Tiled shower cubicle", category: "bathroom", caption: "Shower room", width: 1155, height: 1920 },
  { src: "/images/gallery/garden-side-yard.jpg", alt: "Private garden and side yard", category: "outdoor", caption: "Garden", width: 1920, height: 1254 },
];

export const galleryCategoryLabels: Record<string, string> = {
  exterior: "Exterior",
  bedroom: "Bedrooms",
  bathroom: "Bathrooms",
  lounge: "Lounge",
  kitchen: "Kitchen",
  dining: "Dining",
  outdoor: "Outdoors",
  parking: "Parking",
};
