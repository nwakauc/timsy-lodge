"use client";

import { BedDouble } from "lucide-react";
import { rooms } from "@/data/rooms";

export function AccommodationField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-1 min-w-0 items-center gap-3">
      <BedDouble className="h-5 w-5 text-brand shrink-0" aria-hidden />
      <label className="min-w-0 w-full">
        <span className="block text-xs font-semibold text-foreground">Accommodation</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full truncate bg-transparent text-sm text-foreground focus:outline-none"
        >
          <option value="any">Any</option>
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
