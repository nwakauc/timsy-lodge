import Image from "next/image";
import Link from "next/link";
import { BedDouble, Users } from "lucide-react";
import type { Room } from "@/data/types";
import { formatZAR } from "@/lib/utils";

export function RoomCard({ room }: { room: Room }) {
  const cover = room.images[0];
  return (
    <Link
      href={`/rooms/${room.slug}`}
      className="group block overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-card">
          <BedDouble className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-foreground">{room.name}</h3>
        <p className="mt-1 text-sm text-brand-dark font-medium">
          From {formatZAR(room.priceFromZAR)} / night
        </p>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {room.guests} Guest{room.guests > 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5" aria-hidden />
            {room.bedConfiguration}
          </span>
        </div>
      </div>
    </Link>
  );
}
