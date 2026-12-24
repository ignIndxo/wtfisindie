import { describe, expect, it } from "vitest";
import { upcomingEvents } from "../lib/events";
import { otherEvents } from "./other-events";

// A typo here would not fail the build: an unreadable end time just makes the event vanish.
describe("other events", () => {
  it("fills in every event correctly", () => {
    for (const event of otherEvents) {
      expect(Number.isNaN(Date.parse(event.start)), `${event.id}: start is a valid date`).toBe(false);
      expect(Number.isNaN(Date.parse(event.end)), `${event.id}: end is a valid date`).toBe(false);
      expect(Date.parse(event.end), `${event.id}: ends after it starts`).toBeGreaterThan(Date.parse(event.start));
      expect(event.url, `${event.id}: link`).toMatch(/^https:\/\//);
      expect(event.manual, `${event.id}: marked as added by hand`).toBe(true);
    }
  });

  it("gives every event its own id", () => {
    const ids = otherEvents.map((event) => event.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("shows each event until the moment it ends, then drops it", () => {
    for (const event of otherEvents) {
      const end = Date.parse(event.end);
      expect(upcomingEvents([event], new Date(end - 1)), event.id).toHaveLength(1);
      expect(upcomingEvents([event], new Date(end)), event.id).toHaveLength(0);
    }
  });
});
