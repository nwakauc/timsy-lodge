import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RoomCard } from "@/components/rooms/room-card";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Rooms & Entire House",
  description:
    "Browse Timcy Lodge's individual rooms — Master, Blue and White — or book the entire house in Parklands, Cape Town for your family or group.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading
        eyebrow="Choose your stay"
        title="Rooms & Entire House"
        description="Three individually styled bedrooms, or book the whole lodge for exclusive use."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rooms.map((room) => (
          <RoomCard key={room.slug} room={room} />
        ))}
      </div>
    </Container>
  );
}
