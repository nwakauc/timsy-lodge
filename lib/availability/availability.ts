import { getAirbnbCalendar } from "./airbnb";
import type { AccommodationId, AvailabilityResult, BlockedPeriod } from "./types";

const accommodationIds: AccommodationId[] = ["master-bedroom", "white-room", "blue-room", "entire-house"];

export function mergeBlockedPeriods(periods: BlockedPeriod[]) {
  const ordered = [...periods].sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  return ordered.reduce<BlockedPeriod[]>((merged, period) => {
    const previous = merged.at(-1);
    if (previous && period.start <= previous.end) {
      if (period.end > previous.end) previous.end = period.end;
      return merged;
    }
    merged.push({ ...period });
    return merged;
  }, []);
}

export function deriveAvailability(raw: Record<AccommodationId, BlockedPeriod[]>) {
  const entire = raw["entire-house"];
  return {
    "master-bedroom": mergeBlockedPeriods([...raw["master-bedroom"], ...entire]),
    "white-room": mergeBlockedPeriods([...raw["white-room"], ...entire]),
    "blue-room": mergeBlockedPeriods([...raw["blue-room"], ...entire]),
    "entire-house": mergeBlockedPeriods([...entire, ...raw["master-bedroom"], ...raw["white-room"], ...raw["blue-room"]]),
  } satisfies Record<AccommodationId, BlockedPeriod[]>;
}

export function rangeOverlapsBlocked(start: string, end: string, blocked: Pick<BlockedPeriod, "start" | "end">[]) {
  return blocked.some((period) => start < period.end && end > period.start);
}

export async function getAvailability(accommodation: AccommodationId): Promise<AvailabilityResult> {
  const checkedAt = new Date().toISOString();
  try {
    const calendars = await Promise.all(accommodationIds.map(async (id) => [id, await getAirbnbCalendar(id)] as const));
    const raw = Object.fromEntries(calendars) as Record<AccommodationId, BlockedPeriod[]>;
    return { accommodation, blocked: deriveAvailability(raw)[accommodation], lastChecked: checkedAt, verified: true };
  } catch {
    // Do not log calendar URLs, ICS content, or provider error text.
    console.error("Unable to refresh Airbnb calendar availability");
    return { accommodation, blocked: [], lastChecked: checkedAt, verified: false };
  }
}
