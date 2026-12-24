import type { WtfEvent } from "../lib/events";

/**
 * Events the club runs that are not on Fatsoma, such as a quiz. Add one here to show it
 * with the club nights; it comes off the site by itself once its end time passes.
 *
 * Times are ISO 8601 in UTC. In winter that is the same as UK time; in summer UK time is
 * one hour ahead, so 7pm is 18:00Z. The end time only decides when the event comes off the
 * site (the card shows the start time alone), so a rough finish time is fine.
 */
export const otherEvents: WtfEvent[] = [];
