import { getAvailability } from "@/lib/availability/availability";
import type { AccommodationId } from "@/lib/availability/types";

const accommodationIds = new Set<AccommodationId>(["master-bedroom", "white-room", "blue-room", "entire-house"]);

export async function GET(_request: Request, context: RouteContext<"/api/availability/[accommodation]">) {
  const { accommodation } = await context.params;
  if (!accommodationIds.has(accommodation as AccommodationId)) {
    return Response.json({ message: "Unknown accommodation." }, { status: 404 });
  }

  const result = await getAvailability(accommodation as AccommodationId);
  return Response.json({
    accommodation: result.accommodation,
    blocked: result.blocked.map(({ start, end }) => ({ start, end })),
    lastChecked: result.lastChecked,
    verified: result.verified,
  });
}
