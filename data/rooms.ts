import type { Room } from "./types";

/**
 * Central accommodation data. Update pricing, capacity and imagery here —
 * every room card, detail page and booking field reads from this file.
 */
export const rooms: Room[] = [
  {
    slug: "master-bedroom",
    name: "Master Bedroom",
    shortDescription: "Our most spacious room with a statement carved headboard and a private ensuite.",
    description:
      "The Master Bedroom is the largest of our three bedrooms — a generously sized retreat with a plush queen bed, built-in wardrobe space, a flat-screen TV and a dedicated private ensuite bathroom. Soft neutral tones and warm lighting make it an easy place to unwind after a day exploring Cape Town.",
    guests: 2,
    bedrooms: 1,
    bedConfiguration: "1 Queen Bed",
    priceFromZAR: 1200,
    isEntireHouse: false,
    featured: true,
    images: [
      { src: "/images/rooms/master-2.jpg", alt: "Master Room bed with ornate gold headboard", category: "bedroom", width: 1920, height: 1259 },
      { src: "/images/rooms/master-1.jpg", alt: "Master Room bed, side view with nightstands", category: "bedroom", width: 1920, height: 1586 },
      { src: "/images/rooms/master-3.jpg", alt: "Master Room with wardrobe, TV and balcony door", category: "bedroom", width: 1920, height: 1249 },
      { src: "/images/rooms/master-bathroom.jpg", alt: "Master Bedroom private ensuite bathroom", category: "bathroom", width: 4608, height: 3072 },
    ],
    amenities: [
      { label: "Private ensuite bathroom & toilet" },
      { label: "Queen bed" },
      { label: "Air conditioning" },
      { label: "Flat-screen TV" },
      { label: "Built-in wardrobe" },
      { label: "Free Wi-Fi" },
      { label: "Private balcony access" },
      { label: "Full access to kitchen, lounge, garden & play area" },
    ],
  },
  {
    slug: "blue-room",
    name: "Blue Room",
    shortDescription: "A calm, contemporary room with a navy velvet headboard.",
    description:
      "The Blue Room offers a comfortable queen bed set against a tailored navy velvet headboard, with soft ambient lighting and a wall-mounted TV. It shares a full bathroom with the White Room, and guests have full access to the kitchen, lounge and garden. A restful choice for couples or solo travellers.",
    guests: 2,
    bedrooms: 1,
    bedConfiguration: "1 Queen Bed",
    priceFromZAR: 800,
    isEntireHouse: false,
    featured: true,
    images: [
      { src: "/images/rooms/blue-1.jpg", alt: "Blue Room bed with navy velvet headboard", category: "bedroom", width: 1920, height: 1239 },
      { src: "/images/rooms/blue-2.jpg", alt: "Blue Room with wall-mounted TV", category: "bedroom", width: 1920, height: 1223 },
      { src: "/images/gallery/bathroom-tub.jpg", alt: "Shared bathroom with bathtub and basin", category: "bathroom", width: 1366, height: 1920 },
      { src: "/images/gallery/bathroom-shower.jpg", alt: "Shared bathroom shower", category: "bathroom", width: 1155, height: 1920 },
    ],
    amenities: [
      { label: "Queen bed" },
      { label: "Air conditioning" },
      { label: "Flat-screen TV" },
      { label: "Free Wi-Fi" },
      { label: "Bedside reading lamps" },
      { label: "Access to shared full bathroom" },
      { label: "Full access to kitchen, lounge, garden & play area" },
    ],
  },
  {
    slug: "white-room",
    name: "White Room",
    shortDescription: "A bright, classic room with an ivory carved headboard.",
    description:
      "The White Room's carved ivory headboard and soft neutral linens create a bright, airy retreat. Finished with a wall-mounted TV and warm bedside lighting. It shares a full bathroom with the Blue Room, and guests have full access to the kitchen, lounge and garden.",
    guests: 2,
    bedrooms: 1,
    bedConfiguration: "1 Queen Bed",
    priceFromZAR: 800,
    isEntireHouse: false,
    featured: true,
    images: [
      { src: "/images/rooms/white-1.jpg", alt: "White Room bed with ivory carved headboard", category: "bedroom", width: 1902, height: 1920 },
      { src: "/images/rooms/white-2.jpg", alt: "White Room with wall-mounted TV", category: "bedroom", width: 1920, height: 1480 },
      { src: "/images/gallery/bathroom-tub.jpg", alt: "Shared bathroom with bathtub and basin", category: "bathroom", width: 1366, height: 1920 },
      { src: "/images/gallery/bathroom-shower.jpg", alt: "Shared bathroom shower", category: "bathroom", width: 1155, height: 1920 },
    ],
    amenities: [
      { label: "Queen bed" },
      { label: "Air conditioning" },
      { label: "Flat-screen TV" },
      { label: "Free Wi-Fi" },
      { label: "Bedside reading lamps" },
      { label: "Access to shared full bathroom" },
      { label: "Full access to kitchen, lounge, garden & play area" },
    ],
  },
  {
    slug: "entire-house",
    name: "Entire House",
    shortDescription: "All 3 bedrooms and shared spaces, privately, for your group.",
    description:
      "Book the whole of Timcy Lodge for exclusive use of all three bedrooms — Master, Blue and White — plus the lounge, dining room, fully equipped kitchen, gardens and secure parking. Ideal for families, groups travelling together, or hosting a small gathering.",
    guests: 6,
    bedrooms: 3,
    bedConfiguration: "3 Queen Beds across 3 bedrooms",
    priceFromZAR: 3500,
    isEntireHouse: true,
    featured: true,
    images: [
      { src: "/images/gallery/living-room-tv.jpg", alt: "Living room with sofa and wall-mounted TV", category: "lounge", width: 1920, height: 1242 },
      { src: "/images/gallery/lounge-formal.jpg", alt: "Formal lounge with seating and dining area", category: "lounge", width: 1920, height: 1239 },
      { src: "/images/amenities/kitchen.jpg", alt: "Fully equipped kitchen with island", category: "kitchen", width: 1920, height: 1243 },
      { src: "/images/gallery/dining-room.jpg", alt: "Dining room with seating for six", category: "dining", width: 1920, height: 1239 },
      { src: "/images/rooms/master-bathroom.jpg", alt: "Private master ensuite bathroom", category: "bathroom", width: 4608, height: 3072 },
      { src: "/images/gallery/driveway-parking.jpg", alt: "Paved lodge walkway and secure parking area", category: "parking", width: 1920, height: 1535 },
      { src: "/images/hero/exterior-sunset.jpg", alt: "Timcy Lodge exterior at sunset", category: "exterior", width: 1920, height: 1267 },
    ],
    amenities: [
      { label: "Master Bedroom with private ensuite bathroom & toilet" },
      { label: "Blue & White Rooms sharing a full bathroom" },
      { label: "Full kitchen & dining room" },
      { label: "Lounge with TV" },
      { label: "Secure parking, up to 5 cars" },
      { label: "Private garden & play area" },
      { label: "Free Wi-Fi throughout" },
    ],
  },
];

export const individualRooms = rooms.filter((room) => !room.isEntireHouse);
export const entireHouse = rooms.find((room) => room.isEntireHouse)!;

export function getRoomBySlug(slug: string) {
  return rooms.find((room) => room.slug === slug);
}
