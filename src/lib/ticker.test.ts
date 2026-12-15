import { describe, expect, it } from "vitest";
import { buildTickerItems, shortEventName } from "./ticker";

describe("shortEventName", () => {
  it.each([
    ["WTF IS INDIE? THE BEATLES SPECIAL! 👨👨👨👨", "THE BEATLES SPECIAL"],
    ["WTF IS INDIE? BLUR SPECIAL! 🍋", "BLUR SPECIAL"],
    ["wtf is indie - Halloween Special 🎃 !!", "Halloween Special"],
    ["WTF IS INDIE? LOVE NIGHT ❤️👨‍👩‍👧", "LOVE NIGHT"],
    ["FRESHERS 2027 SPECIAL", "FRESHERS 2027 SPECIAL"],
  ])("shortens %j", (title, expected) => {
    expect(shortEventName(title)).toBe(expected);
  });

  it("keeps the full title if nothing would be left", () => {
    expect(shortEventName("WTF IS INDIE? 🍋")).toBe("WTF IS INDIE? 🍋");
  });
});

describe("buildTickerItems", () => {
  it("names the next event and the newest zine article", () => {
    expect(
      buildTickerItems({
        nextEventTitle: "WTF IS INDIE? Blur Special! 🍋",
        latestZineTitle: "The Strokes Live at the O2",
      }),
    ).toEqual([
      "BLUR SPECIAL TICKETS OUT",
      "BEST CLUB NIGHT IN SOUTHAMPTON",
      "NEW IN THE ZINE: THE STROKES LIVE AT THE O2",
    ]);
  });

  it("drops the ticket line when there are no upcoming events", () => {
    expect(buildTickerItems({ latestZineTitle: "A Review" })).toEqual([
      "BEST CLUB NIGHT IN SOUTHAMPTON",
      "NEW IN THE ZINE: A REVIEW",
    ]);
  });

  it("drops the zine line when there are no articles", () => {
    expect(buildTickerItems({ nextEventTitle: "WTF IS INDIE? Blur Special!" })).toEqual([
      "BLUR SPECIAL TICKETS OUT",
      "BEST CLUB NIGHT IN SOUTHAMPTON",
    ]);
  });

  it("keeps the club line when there is nothing else", () => {
    expect(buildTickerItems({})).toEqual(["BEST CLUB NIGHT IN SOUTHAMPTON"]);
  });
});
