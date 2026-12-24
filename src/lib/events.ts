import { otherEvents } from "../config/other-events";

/** The shape of an event on the site. The Fatsoma scraper produces this. */
export interface WtfEvent {
  id: string;
  slug: string;
  title: string;
  description?: string;
  /** ISO 8601 UTC instant. */
  start: string;
  /** ISO 8601 UTC instant. */
  end: string;
  venue: string;
  city: string;
  image?: string;
  /** The event's own Fatsoma page, or where to find out more for a hand-added event. */
  url: string;
  soldOut?: boolean;
  /**
   * Added by hand in src/config/other-events.ts, not fetched from Fatsoma (a quiz, say).
   * It is not ticketed through Fatsoma, so the top bar skips it, and its end time is only
   * a guess used to take it off the site, so its card shows the start time alone.
   */
  manual?: boolean;
  /** An extra line on the card, such as how to pay. */
  detail?: string;
}

// Written by `npm run scrape`. A glob, so a missing file can be explained below
// rather than failing as an unresolved import.
const scraped = import.meta.glob<WtfEvent[]>("../data/events.json", {
  eager: true,
  import: "default",
});

/** The events that have not finished yet, soonest first. */
export function upcomingEvents(events: WtfEvent[], now: Date): WtfEvent[] {
  return events
    .filter((event) => Date.parse(event.end) > now.getTime())
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}

/** The first event that is sold through Fatsoma, for the "tickets out" message. */
export function nextTicketedEvent(events: WtfEvent[]): WtfEvent | undefined {
  return events.find((event) => !event.manual);
}

/** Upcoming events: the last Fatsoma fetch plus any added by hand. */
export function getEvents(now = new Date()): WtfEvent[] {
  const [events] = Object.values(scraped);
  // Fail rather than quietly publish a site that claims there are no events.
  if (!events) throw new Error("No events file found. Run `npm run scrape` first.");
  return upcomingEvents([...events, ...otherEvents], now);
}
