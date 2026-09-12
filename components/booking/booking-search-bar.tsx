"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CalendarPopover } from "./calendar-popover";
import { GuestsField } from "./guests-field";
import { AccommodationField } from "./accommodation-field";
import { rooms } from "@/data/rooms";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function BookingSearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);
  const [accommodation, setAccommodation] = useState("any");
  const [error, setError] = useState<string | null>(null);

  const maxGuests = useMemo(() => {
    if (accommodation === "any") return 6;
    const room = rooms.find((r) => r.slug === accommodation);
    return room?.guests ?? 6;
  }, [accommodation]);

  function handleAccommodationChange(value: string) {
    setAccommodation(value);
    const room = rooms.find((r) => r.slug === value);
    if (room && guests > room.guests) setGuests(room.guests);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError("Please select a check-in and check-out date.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    if (guests < 1) {
      setError("Please select at least 1 guest.");
      return;
    }
    if (guests > maxGuests) {
      setError(`This accommodation allows a maximum of ${maxGuests} guests.`);
      return;
    }

    const params = new URLSearchParams({
      checkIn: checkIn.toISOString().slice(0, 10),
      checkOut: checkOut.toISOString().slice(0, 10),
      guests: String(guests),
      accommodation,
    });
    router.push(`/book?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative z-10 rounded-[2rem] border border-border bg-surface/95 p-4 shadow-soft backdrop-blur sm:p-5 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:divide-x sm:divide-border">
        <div className="sm:pr-4">
          <CalendarPopover label="Check-in" value={checkIn} onChange={setCheckIn} disabledBefore={startOfToday()} />
        </div>
        <div className="sm:px-4">
          <CalendarPopover
            label="Check-out"
            value={checkOut}
            onChange={setCheckOut}
            disabledBefore={checkIn ? new Date(checkIn.getTime() + 86400000) : startOfToday()}
          />
        </div>
        <div className="sm:px-4">
          <GuestsField guests={guests} onChange={setGuests} max={maxGuests} />
        </div>
        <div className="sm:px-4">
          <AccommodationField value={accommodation} onChange={handleAccommodationChange} />
        </div>
        <div className="pt-2 sm:pt-0 sm:pl-4">
          <button
            type="submit"
            aria-label="Search availability"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-soft transition-transform hover:scale-105 sm:h-11 sm:w-11"
          >
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
