import type { WtfEvent } from "../lib/events";
import { site } from "./site";

/**
 * Events the club runs that are not on Fatsoma, such as a quiz. Add one here to show it
 * with the club nights; it comes off the site by itself once its end time passes.
 *
 * Times are ISO 8601 in UTC. In winter that is the same as UK time; in summer UK time is
 * one hour ahead, so 7pm is 18:00Z. The end time only decides when the event comes off the
 * site (the card shows the start time alone), so a rough finish time is fine.
 */
export const otherEvents: WtfEvent[] = [
  {
    id: "big-fat-music-quiz-2027-01-17",
    slug: "big-fat-music-quiz-2027-01-17",
    title: "BIG FAT MUSIC QUIZ!",
    start: "2027-01-17T19:00:00.000Z",
    end: "2027-01-17T22:00:00.000Z",
    venue: "The Queen Mary, Ocean Village",
    city: "Southampton",
    // Where the card links to: the club's Instagram, where the event was announced.
    url: site.instagramUrl,
    manual: true,
    detail: "£2 PER PERSON ON THE NIGHT · TEAMS OF UP TO 6 · DM US TO SAVE A TABLE",
  },
];
