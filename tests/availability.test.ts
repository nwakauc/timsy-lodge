import assert from "node:assert/strict";
import test from "node:test";
import { parseAirbnbIcal } from "../lib/availability/airbnb";
import { deriveAvailability, getAvailability, mergeBlockedPeriods, rangeOverlapsBlocked } from "../lib/availability/availability";
import type { AccommodationId, BlockedPeriod } from "../lib/availability/types";

const ids: AccommodationId[] = ["master-bedroom", "white-room", "blue-room", "entire-house"];

function period(accommodationId: AccommodationId, start: string, end: string): BlockedPeriod {
  return { accommodationId, start, end, source: "airbnb" };
}

function raw(blocks: Partial<Record<AccommodationId, BlockedPeriod[]>>) {
  return Object.fromEntries(ids.map((id) => [id, blocks[id] ?? []])) as Record<AccommodationId, BlockedPeriod[]>;
}

test("parses Airbnb iCal events and preserves the exclusive checkout date", () => {
  const events = parseAirbnbIcal("BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART;VALUE=DATE:20260918\nDTEND;VALUE=DATE:20260921\nSUMMARY:Private\nEND:VEVENT\nEND:VCALENDAR", "white-room");
  assert.deepEqual(events.map(({ start, end }) => ({ start, end })), [{ start: "2026-09-18", end: "2026-09-21" }]);
  assert.equal(rangeOverlapsBlocked("2026-09-21", "2026-09-22", events), false);
});

test("whole-house blocks flow to every individual bedroom", () => {
  const result = deriveAvailability(raw({ "entire-house": [period("entire-house", "2026-09-20", "2026-09-23")] }));
  assert.equal(result["master-bedroom"].length, 1);
  assert.equal(result["white-room"].length, 1);
  assert.equal(result["blue-room"].length, 1);
});

test("each individual bedroom blocks the entire house, but not another bedroom", () => {
  for (const id of ["master-bedroom", "white-room", "blue-room"] as const) {
    const result = deriveAvailability(raw({ [id]: [period(id, "2026-09-25", "2026-09-28")] }));
    assert.equal(result["entire-house"].length, 1);
  }
  const result = deriveAvailability(raw({ "master-bedroom": [period("master-bedroom", "2026-09-25", "2026-09-28")] }));
  assert.deepEqual(result["white-room"], []);
  assert.deepEqual(result["blue-room"], []);
});

test("merges overlapping and adjacent periods without duplicates", () => {
  const merged = mergeBlockedPeriods([
    period("blue-room", "2026-09-20", "2026-09-23"),
    period("blue-room", "2026-09-18", "2026-09-21"),
    period("blue-room", "2026-09-23", "2026-09-25"),
  ]);
  assert.deepEqual(merged.map(({ start, end }) => ({ start, end })), [{ start: "2026-09-18", end: "2026-09-25" }]);
});

test("rejects a requested range spanning an unavailable night", () => {
  const blocked = [period("white-room", "2026-09-19", "2026-09-21")];
  assert.equal(rangeOverlapsBlocked("2026-09-17", "2026-09-22", blocked), true);
  assert.equal(rangeOverlapsBlocked("2026-09-21", "2026-09-22", blocked), false);
});

test("a calendar configuration or fetch failure is explicitly unverified, never available", async () => {
  const original = process.env.AIRBNB_ICAL_MASTER_BEDROOM;
  delete process.env.AIRBNB_ICAL_MASTER_BEDROOM;
  const result = await getAvailability("master-bedroom");
  if (original) process.env.AIRBNB_ICAL_MASTER_BEDROOM = original;
  assert.equal(result.verified, false);
  assert.deepEqual(result.blocked, []);
});
