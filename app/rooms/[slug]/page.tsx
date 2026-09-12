import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Users, BedDouble, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { RoomGallery } from "@/components/rooms/room-gallery";
import { RoomCard } from "@/components/rooms/room-card";
import { rooms, getRoomBySlug } from "@/data/rooms";
import { property } from "@/data/property";
import { houseRules, cancellationSummary, safetyNotes } from "@/data/policies";
import { formatZAR } from "@/lib/utils";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};
  return {
    title: `${room.name} | From ${formatZAR(room.priceFromZAR)} a night`,
    description: `${room.shortDescription} Sleeps ${room.guests} guests, ${room.bedConfiguration.toLowerCase()}. Located in Parklands, Cape Town.`,
    alternates: { canonical: `/rooms/${room.slug}` },
  };
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const alternatives = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <Container className="py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/rooms" className="hover:text-foreground">
          Rooms
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{room.name}</span>
      </nav>

      <RoomGallery images={room.images} roomName={room.name} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="font-display text-4xl text-foreground">{room.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden />
              {room.guests} Guest{room.guests > 1 ? "s" : ""}
            </span>
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" aria-hidden />
              {room.bedConfiguration}
            </span>
            {room.isEntireHouse && (
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
                All 3 bedrooms, privately
              </span>
            )}
          </div>

          <p className="mt-6 text-base leading-relaxed text-foreground/90">{room.description}</p>

          {room.isEntireHouse ? (
            <p className="mt-4 rounded-2xl bg-surface-soft p-4 text-sm text-foreground/80">
              Booking the Entire House gives your group exclusive, private use of all three bedrooms
              (Master, Blue and White) plus the lounge, dining room, kitchen, garden and parking — no
              shared spaces with other guests.
            </p>
          ) : (
            <p className="mt-4 rounded-2xl bg-surface-soft p-4 text-sm text-foreground/80">
              {room.slug === "master-bedroom"
                ? "The Master Bedroom has its own private ensuite bathroom and toilet, dedicated to this room only."
                : "This room shares a full bathroom with one other bedroom."}{" "}
              The kitchen, lounge, garden and play areas are shared spaces accessible to all guests
              staying at Timcy Lodge.
            </p>
          )}

          <h2 className="mt-10 font-display text-2xl text-foreground">What this place offers</h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {room.amenities.map((amenity) => (
              <li key={amenity.label} className="flex items-center gap-2.5 text-sm text-foreground/85">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {amenity.label}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 rounded-2xl border border-border p-6 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="h-4 w-4 text-brand" aria-hidden /> Check-in / Check-out
              </h3>
              <p className="mt-2 text-sm text-muted">Check-in from {property.checkIn}</p>
              <p className="text-sm text-muted">Check-out by {property.checkOut}</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-brand" aria-hidden /> Cancellation
              </h3>
              <p className="mt-2 text-sm text-muted">{cancellationSummary}</p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-foreground">House rules</h3>
            <ul className="mt-3 space-y-2">
              {houseRules.slice(0, 4).map((rule) => (
                <li key={rule} className="text-sm text-muted">
                  • {rule}
                </li>
              ))}
            </ul>
            <Link href="/house-rules" className="mt-2 inline-block text-sm font-medium text-brand-dark hover:underline">
              Read full house rules
            </Link>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-foreground">Safety & property notes</h3>
            <ul className="mt-3 space-y-2">
              {safetyNotes.map((note) => (
                <li key={note} className="text-sm text-muted">
                  • {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-[2rem] border border-border bg-surface p-6 shadow-card lg:sticky lg:top-28">
          <p className="text-sm text-muted">From</p>
          <p className="font-display text-3xl text-foreground">
            {formatZAR(room.priceFromZAR)} <span className="text-base font-sans text-muted">/ night</span>
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Button href={`/book?accommodation=${room.slug}&guests=${room.guests}`} size="lg" className="w-full">
              Book this room
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </aside>
      </div>

      {alternatives.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl text-foreground mb-6">You might also like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.map((alt) => (
              <RoomCard key={alt.slug} room={alt} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
