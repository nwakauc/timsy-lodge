export interface AmenityGroup {
  title: string;
  icon: "bed" | "car" | "wifi" | "utensils" | "users" | "wind" | "tv" | "shield" | "flower" | "shirt";
  items: string[];
}

export const featureStrip = [
  { icon: "bed" as const, title: "3 Comfy Bedrooms", subtitle: "Private & comfortable" },
  { icon: "car" as const, title: "Secure Parking", subtitle: "Up to 5 cars" },
  { icon: "wifi" as const, title: "High Speed Wi-Fi", subtitle: "Stay connected" },
  { icon: "utensils" as const, title: "Fully Equipped", subtitle: "Kitchen & amenities" },
  { icon: "users" as const, title: "Event Space", subtitle: "Host your events", badge: "New" },
];

export const amenityGroups: AmenityGroup[] = [
  {
    title: "Bedrooms",
    icon: "bed",
    items: ["3 individually styled bedrooms", "Queen beds", "Air conditioning", "Flat-screen TVs", "Wardrobe storage"],
  },
  {
    title: "Kitchen & Dining",
    icon: "utensils",
    items: ["Fully equipped kitchen", "Fridge, oven & stovetop", "Kettle & microwave", "Washing machine", "Dining table seating 6"],
  },
  {
    title: "Connectivity",
    icon: "wifi",
    items: ["Free high-speed Wi-Fi throughout", "Smart TVs in bedrooms and lounge"],
  },
  {
    title: "Parking & Security",
    icon: "car",
    items: ["Secure gated driveway", "Parking for up to 5 vehicles", "Perimeter walling", "Electric fencing"],
  },
  {
    title: "Outdoor & Shared Spaces",
    icon: "flower",
    items: ["Private garden", "Lounge with TV", "Formal dining area"],
  },
  {
    title: "Comfort",
    icon: "wind",
    items: ["Air conditioning in all bedrooms", "Fresh linen & towels", "Warm, residential atmosphere"],
  },
];
