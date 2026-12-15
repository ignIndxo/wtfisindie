import { describe, expect, it } from "vitest";
import { formatNightDate, groupByNight, parseNightFolder } from "./gallery";

describe("parseNightFolder", () => {
  it("reads the date and the night's name", () => {
    expect(parseNightFolder("2026-12-10-winter-wunderland")).toEqual({
      folder: "2026-12-10-winter-wunderland",
      date: "2026-12-10",
      title: "winter wunderland",
    });
  });

  it.each([
    ["no date", "winter-wunderland"],
    ["no name", "2026-12-10"],
    ["a month that does not exist", "2026-13-45-oops"],
    ["a day that does not exist", "2026-02-30-oops"],
    ["a date in the wrong order", "10-12-2026-winter"],
  ])("rejects a folder with %s", (_, folder) => {
    expect(parseNightFolder(folder)).toBeUndefined();
  });
});

describe("formatNightDate", () => {
  it("writes the date the way the site does", () => {
    expect(formatNightDate("2026-12-10")).toBe("10 DEC 2026");
  });
});

describe("groupByNight", () => {
  const path = (folder: string, file: string) => `../content/gallery/${folder}/${file}`;
  const files = {
    [path("2026-11-26-beatles-special", "b.jpg")]: "beatles b",
    [path("2026-12-10-winter-wunderland", "IMG_10.jpg")]: "winter 10",
    [path("2026-12-10-winter-wunderland", "IMG_2.jpg")]: "winter 2",
    [path("2026-11-26-beatles-special", "a.jpg")]: "beatles a",
  };

  it("puts the newest night first and its photos in file order", () => {
    const grouped = groupByNight(files);
    expect(grouped.map((g) => g.night.folder)).toEqual([
      "2026-12-10-winter-wunderland",
      "2026-11-26-beatles-special",
    ]);
    // IMG_2 comes before IMG_10: numbers are compared as numbers.
    expect(grouped[0].photos).toEqual(["winter 2", "winter 10"]);
    expect(grouped[1].photos).toEqual(["beatles a", "beatles b"]);
  });

  it("is empty when there are no photos", () => {
    expect(groupByNight({})).toEqual([]);
  });

  it("fails, naming the folder, rather than dropping its photos", () => {
    expect(() => groupByNight({ ...files, [path("my-photos", "x.jpg")]: "x" })).toThrow(
      /Rename: my-photos/,
    );
  });
});
