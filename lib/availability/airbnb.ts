import type { AccommodationId, BlockedPeriod } from "./types";

const calendarEnvironment: Record<AccommodationId, string> = {
  "master-bedroom": "AIRBNB_ICAL_MASTER_BEDROOM",
  "white-room": "AIRBNB_ICAL_WHITE_ROOM",
  "blue-room": "AIRBNB_ICAL_BLUE_ROOM",
  "entire-house": "AIRBNB_ICAL_ENTIRE_HOUSE",
};

function unfoldIcs(ics: string) {
  return ics.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
}

function toIsoDate(value: string) {
  const match = value.match(/^(\d{4})(\d{2})(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
}

function nextDate(date: string) {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + 1);
  return value.toISOString().slice(0, 10);
}

/** Parse only date boundaries. Reservation titles, guests and notes are ignored. */
export function parseAirbnbIcal(ics: string, accommodationId: AccommodationId): BlockedPeriod[] {
  const events = ics.split("BEGIN:VEVENT").slice(1).map((event) => event.split("END:VEVENT")[0]);

  return events.flatMap((event) => {
    const lines = unfoldIcs(event);
    if (lines.some((line) => line.toUpperCase() === "STATUS:CANCELLED")) return [];
    const startValue = lines.find((line) => line.startsWith("DTSTART"))?.split(":").slice(1).join(":");
    const endValue = lines.find((line) => line.startsWith("DTEND"))?.split(":").slice(1).join(":");
    const start = startValue ? toIsoDate(startValue) : null;
    // DTEND is exclusive for Airbnb all-day reservation events. A missing end is one blocked night.
    const end = endValue ? toIsoDate(endValue) : start ? nextDate(start) : null;
    return start && end && end > start ? [{ start, end, source: "airbnb" as const, accommodationId }] : [];
  });
}

export async function getAirbnbCalendar(accommodationId: AccommodationId) {
  const url = process.env[calendarEnvironment[accommodationId]];
  if (!url) throw new Error(`Missing Airbnb calendar configuration for ${accommodationId}`);

  const response = await fetch(url, {
    next: { revalidate: 900 },
    headers: { accept: "text/calendar, text/plain;q=0.9" },
  } as RequestInit & { next: { revalidate: number } });
  if (!response.ok) throw new Error(`Airbnb calendar request failed with ${response.status}`);
  return parseAirbnbIcal(await response.text(), accommodationId);
}
