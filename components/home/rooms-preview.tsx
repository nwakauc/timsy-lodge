import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { RoomCard } from "@/components/rooms/room-card";
import { rooms } from "@/data/rooms";

export function RoomsPreview() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Choose your stay"
            title="Rooms"
            description="Comfortable rooms for every kind of stay."
          />
          <Button href="/rooms" variant="ghost" className="self-start sm:self-auto shrink-0">
            View all rooms
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </Container>
    </section>
  );
}
