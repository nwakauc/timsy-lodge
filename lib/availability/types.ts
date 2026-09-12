export type AccommodationId = "master-bedroom" | "white-room" | "blue-room" | "entire-house";

export type BlockedPeriod = {
  start: string;
  end: string;
  source: "airbnb";
  accommodationId: AccommodationId;
};

export type AvailabilityResult = {
  accommodation: AccommodationId;
  blocked: BlockedPeriod[];
  lastChecked: string;
  verified: boolean;
};
