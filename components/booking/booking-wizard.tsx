"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { CalendarPopover } from "./calendar-popover";
import { GuestsField } from "./guests-field";
import { AccommodationField } from "./accommodation-field";
import { rooms, getRoomBySlug } from "@/data/rooms";
import { bookingFees } from "@/lib/booking/pricing";
import { formatZAR, formatDate, nightsBetween, cn } from "@/lib/utils";
import { whatsappMessageHref } from "@/lib/whatsapp";
import type { AvailabilityResult, GuestDetails } from "@/lib/booking/types";

type CalendarAvailability = { blocked: { start: string; end: string }[]; verified: boolean };

function isoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const steps = ["Dates & Guests", "Confirm Stay", "Your Details", "Price Summary", "Request Sent"] as const;

function StepIndicator({ current }: { current: number }) {
  return (
    <ol className="mb-10 flex flex-wrap gap-x-6 gap-y-2" aria-label="Booking progress">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const active = stepNum === current;
        const done = stepNum < current;
        return (
          <li key={label} className="flex items-center gap-2 text-sm">
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold",
                done && "bg-brand text-white",
                active && "bg-brand-soft text-brand-dark",
                !done && !active && "bg-surface-soft text-muted"
              )}
            >
              {done ? <CheckCircle2 className="h-4 w-4" /> : stepNum}
            </span>
            <span className={cn(active ? "text-foreground font-medium" : "text-muted")}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function BookingWizard({
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  initialAccommodation,
}: {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  initialAccommodation?: string;
}) {
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState<Date | undefined>(initialCheckIn ? new Date(initialCheckIn) : undefined);
  const [checkOut, setCheckOut] = useState<Date | undefined>(initialCheckOut ? new Date(initialCheckOut) : undefined);
  const [guests, setGuests] = useState(initialGuests ?? 1);
  const [accommodation, setAccommodation] = useState(initialAccommodation ?? "any");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AvailabilityResult[]>([]);
  const [calendarBlocked, setCalendarBlocked] = useState<{ start: string; end: string }[]>([]);
  const [calendarFailed, setCalendarFailed] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [guestDetails, setGuestDetails] = useState<GuestDetails>({
    firstName: "",
    surname: "",
    email: "",
    phone: "",
    guests: initialGuests ?? 1,
    message: "",
  });

  const maxGuests = useMemo(() => {
    if (accommodation === "any") return 6;
    return rooms.find((r) => r.slug === accommodation)?.guests ?? 6;
  }, [accommodation]);

  const selectedRoom = selectedSlug ? getRoomBySlug(selectedSlug) : undefined;
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  useEffect(() => {
    if (accommodation === "any") return;
    let cancelled = false;
    fetch(`/api/availability/${accommodation}`)
      .then(async (response) => ({ response, data: await response.json() as CalendarAvailability }))
      .then(({ response, data }) => {
        if (cancelled) return;
        setCalendarBlocked(response.ok && data.verified ? data.blocked : []);
        setCalendarFailed(!response.ok || !data.verified);
      })
      .catch(() => {
        if (!cancelled) {
          setCalendarBlocked([]);
          setCalendarFailed(true);
        }
      });
    return () => { cancelled = true; };
  }, [accommodation]);

  function handleAccommodationChange(value: string) {
    setAccommodation(value);
    const room = rooms.find((r) => r.slug === value);
    if (room && guests > room.guests) setGuests(room.guests);
  }

  async function handleCheckAvailability() {
    setError(null);
    if (!checkIn || !checkOut) {
      setError("Please select a check-in and check-out date.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    if (guests > maxGuests) {
      setError(`This accommodation allows a maximum of ${maxGuests} guests.`);
      return;
    }

    setLoading(true);
    const candidates = accommodation === "any" ? rooms : rooms.filter((room) => room.slug === accommodation);
    try {
      const calendars = await Promise.all(candidates.map(async (room) => {
        const response = await fetch(`/api/availability/${room.slug}`);
        const data = await response.json() as CalendarAvailability;
        return { room, data, verified: response.ok && data.verified };
      }));
      const checkInIso = isoDate(checkIn);
      const checkOutIso = isoDate(checkOut);
      const unavailable = (blocked: { start: string; end: string }[]) => blocked.some((period) => checkInIso < period.end && checkOutIso > period.start);
      const allVerified = calendars.every((calendar) => calendar.verified);
      setCalendarFailed(!allVerified);
      const availability = calendars.map(({ room, data, verified }) => ({
        accommodationId: room.slug as AvailabilityResult["accommodationId"],
        available: verified ? !unavailable(data.blocked) && guests <= room.guests : guests <= room.guests,
        priceFromZAR: room.priceFromZAR,
        nights,
        totalZAR: room.priceFromZAR * nights,
      }));
      setResults(availability);
      setSelectedSlug(availability.find((result) => result.available)?.accommodationId ?? null);
      setStep(2);
    } catch {
      setCalendarFailed(true);
      setResults(candidates.filter((room) => guests <= room.guests).map((room) => ({
        accommodationId: room.slug as AvailabilityResult["accommodationId"], available: true,
        priceFromZAR: room.priceFromZAR, nights, totalZAR: room.priceFromZAR * nights,
      })));
      setSelectedSlug(candidates.find((room) => guests <= room.guests)?.slug ?? null);
      setStep(2);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitBooking() {
    const message = [
      "Hi Timcy Lodge, I would like to request a booking.",
      "",
      `Accommodation: ${selectedRoom?.name ?? "Not selected"}`,
      `Check-in: ${checkIn ? formatDate(checkIn) : "Not selected"}`,
      `Check-out: ${checkOut ? formatDate(checkOut) : "Not selected"}`,
      `Guests: ${guests}`,
      `Nights: ${nights}`,
      `Estimated total: ${formatZAR(subtotal)}`,
      `Guest: ${guestDetails.firstName} ${guestDetails.surname}`,
      `Email: ${guestDetails.email}`,
      `Phone: ${guestDetails.phone}`,
      guestDetails.message ? `Special request: ${guestDetails.message}` : "",
    ].filter(Boolean).join("\n");
    window.location.assign(whatsappMessageHref(message));
  }

  const nightlyRate = selectedRoom?.priceFromZAR ?? 0;
  const subtotal = nightlyRate * nights;
  const priceBreakdown = {
    nightlyRateZAR: nightlyRate,
    nights,
    subtotalZAR: subtotal,
    cleaningFeeZAR: bookingFees.cleaningFeeZAR,
    discountZAR: bookingFees.discountZAR,
    totalZAR: subtotal + bookingFees.cleaningFeeZAR - bookingFees.discountZAR,
  };

  return (
    <div>
      <StepIndicator current={step} />

      {step === 1 && (
        <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <CalendarPopover label="Check-in" value={checkIn} onChange={setCheckIn} disabledBefore={startOfToday()} unavailable={accommodation === "any" ? [] : calendarBlocked} />
            <CalendarPopover
              label="Check-out"
              value={checkOut}
              onChange={setCheckOut}
              disabledBefore={checkIn ? new Date(checkIn.getTime() + 86400000) : startOfToday()}
              unavailable={accommodation === "any" ? [] : calendarBlocked}
            />
            <GuestsField guests={guests} onChange={setGuests} max={maxGuests} />
            <AccommodationField value={accommodation} onChange={handleAccommodationChange} />
          </div>
          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-red-600">
              {error}
            </p>
          )}
          {calendarFailed && accommodation !== "any" && <p className="text-sm text-muted">We couldn&apos;t verify live calendar availability right now. Send us your dates on WhatsApp and we&apos;ll confirm them for you.</p>}
          <button
            type="button"
            onClick={handleCheckAvailability}
            disabled={loading}
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? "Checking..." : "Check Availability"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8">
          <h2 className="font-display text-xl text-foreground">Confirm your stay</h2>
          <p className="mt-1 text-sm text-muted">
            {checkIn && formatDate(checkIn)} — {checkOut && formatDate(checkOut)} · {nights} night{nights !== 1 ? "s" : ""} · {guests} guest{guests > 1 ? "s" : ""}
          </p>
          {calendarFailed && <p className="mt-3 rounded-xl bg-brand-soft/50 p-3 text-sm text-foreground">Calendar availability could not be verified. You can still send a manual WhatsApp request and Timsy Lodge will confirm your dates.</p>}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {results.map((result) => {
              const room = getRoomBySlug(result.accommodationId);
              if (!room) return null;
              const selected = selectedSlug === result.accommodationId;
              return (
                <button
                  key={result.accommodationId}
                  type="button"
                  disabled={!result.available}
                  onClick={() => setSelectedSlug(result.accommodationId)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-colors disabled:opacity-40",
                    selected ? "border-brand bg-brand-soft/40" : "border-border hover:border-brand"
                  )}
                >
                  <p className="font-medium text-foreground">{room.name}</p>
                  <p className="text-sm text-muted">
                    {result.available ? `${formatZAR(result.priceFromZAR)} / night` : "Not available for these dates"}
                  </p>
                </button>
              );
            })}
          </div>

          {results.every((r) => !r.available) && (
            <p className="mt-4 text-sm text-red-600">
              No accommodation is available for these dates. Please go back and try different dates.
            </p>
          )}

          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
            <button
              type="button"
              disabled={!selectedSlug}
              onClick={() => setStep(3)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft disabled:opacity-50"
            >
              Continue <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(4);
          }}
          className="rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8"
        >
          <h2 className="font-display text-xl text-foreground">Your details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-foreground">
              First name
              <input
                required
                value={guestDetails.firstName}
                onChange={(e) => setGuestDetails((g) => ({ ...g, firstName: e.target.value }))}
                className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </label>
            <label className="text-sm font-medium text-foreground">
              Surname
              <input
                required
                value={guestDetails.surname}
                onChange={(e) => setGuestDetails((g) => ({ ...g, surname: e.target.value }))}
                className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </label>
            <label className="text-sm font-medium text-foreground">
              Email
              <input
                required
                type="email"
                value={guestDetails.email}
                onChange={(e) => setGuestDetails((g) => ({ ...g, email: e.target.value }))}
                className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </label>
            <label className="text-sm font-medium text-foreground">
              Phone
              <input
                required
                type="tel"
                value={guestDetails.phone}
                onChange={(e) => setGuestDetails((g) => ({ ...g, phone: e.target.value }))}
                className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </label>
          </div>
          <label className="mt-5 block text-sm font-medium text-foreground">
            Special request (optional)
            <textarea
              rows={4}
              value={guestDetails.message}
              onChange={(e) => setGuestDetails((g) => ({ ...g, message: e.target.value }))}
              className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
            />
          </label>

          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
            <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft">
              Continue <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </form>
      )}

      {step === 4 && selectedRoom && (
        <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-8">
          <h2 className="font-display text-xl text-foreground">Price summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">
                {formatZAR(priceBreakdown.nightlyRateZAR)} × {priceBreakdown.nights} night{priceBreakdown.nights !== 1 ? "s" : ""}
              </dt>
              <dd className="text-foreground">{formatZAR(priceBreakdown.subtotalZAR)}</dd>
            </div>
            {priceBreakdown.cleaningFeeZAR > 0 && (
              <div className="flex justify-between">
                <dt className="text-muted">Cleaning fee</dt>
                <dd className="text-foreground">{formatZAR(priceBreakdown.cleaningFeeZAR)}</dd>
              </div>
            )}
            {priceBreakdown.discountZAR > 0 && (
              <div className="flex justify-between">
                <dt className="text-muted">Discount</dt>
                <dd className="text-foreground">-{formatZAR(priceBreakdown.discountZAR)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
              <dt className="text-foreground">Total</dt>
              <dd className="text-foreground">{formatZAR(priceBreakdown.totalZAR)}</dd>
            </div>
          </dl>

          <div className="mt-6 rounded-2xl bg-surface-soft p-4 text-sm text-foreground/80">
            <p className="font-medium text-foreground">{selectedRoom.name}</p>
            <p>
              {checkIn && formatDate(checkIn)} — {checkOut && formatDate(checkOut)} · {guestDetails.firstName} {guestDetails.surname}
            </p>
          </div>

          <p className="mt-4 text-xs text-muted">
            This is a booking request, not a confirmed reservation. We&apos;ll confirm availability and payment options directly with you.
          </p>

          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => setStep(3)} className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back
            </button>
            <button
              type="button"
              onClick={handleSubmitBooking}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-white shadow-soft disabled:opacity-60"
            >
              Request Booking on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">WhatsApp will open with these details prefilled for your review before sending.</p>
        </div>
      )}

    </div>
  );
}
