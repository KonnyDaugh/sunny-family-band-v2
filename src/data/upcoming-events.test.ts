import { describe, expect, it } from "vitest";
import type { BandEvent } from "@/data/events";
import { getUpcomingEvents } from "@/data/upcoming-events";

const referenceTime = Date.parse("2026-01-01T00:00:00Z");

function createEvent(id: string, startsAt: string): BandEvent {
  return {
    id,
    title: id,
    startsAt,
    venue: "Test venue",
    address: "Test address",
    mapUrl: "https://example.com",
  };
}

describe("getUpcomingEvents", () => {
  it("excludes past events", () => {
    const pastEvent = createEvent("past", "2025-12-31T23:59:59Z");

    expect(getUpcomingEvents([pastEvent], referenceTime)).toEqual([]);
  });

  it("includes future events", () => {
    const futureEvent = createEvent("future", "2026-01-01T00:00:01Z");

    expect(getUpcomingEvents([futureEvent], referenceTime)).toEqual([
      futureEvent,
    ]);
  });

  it("sorts upcoming events chronologically", () => {
    const laterEvent = createEvent("later", "2026-03-01T12:00:00Z");
    const earlierEvent = createEvent("earlier", "2026-02-01T12:00:00Z");

    expect(
      getUpcomingEvents([laterEvent, earlierEvent], referenceTime),
    ).toEqual([earlierEvent, laterEvent]);
  });

  it("returns an empty array when there are no events", () => {
    expect(getUpcomingEvents([], referenceTime)).toEqual([]);
  });

  it("excludes events with invalid dates", () => {
    const invalidEvent = createEvent("invalid", "not-a-date");

    expect(getUpcomingEvents([invalidEvent], referenceTime)).toEqual([]);
  });
});
