import type { BandEvent } from "@/data/events";

export function getUpcomingEvents(
  events: readonly BandEvent[],
  referenceTime: number,
): BandEvent[] {
  return events
    .filter((event) => {
      const timestamp = Date.parse(event.startsAt);
      return Number.isFinite(timestamp) && timestamp > referenceTime;
    })
    .sort(
      (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt),
    );
}
