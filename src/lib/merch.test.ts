import { describe, expect, it } from "vitest";
import { buyAction } from "./merch";

const INSTAGRAM = "https://www.instagram.com/example";
const SHOP = "https://shop.example.com/tee";
const NOTE = "Buy it in person on the night.";

describe("buyAction", () => {
  it("links to the shop when there is one", () => {
    expect(buyAction({ soldOut: false, buyUrl: SHOP }, INSTAGRAM)).toEqual({
      label: "BUY IT",
      href: SHOP,
    });
  });

  it("shows the note, with nothing to click, when there is one and no shop link", () => {
    expect(buyAction({ soldOut: false, buyNote: NOTE }, INSTAGRAM)).toEqual({ label: NOTE });
  });

  it("prefers a shop link over the note", () => {
    expect(buyAction({ soldOut: false, buyUrl: SHOP, buyNote: NOTE }, INSTAGRAM)).toEqual({
      label: "BUY IT",
      href: SHOP,
    });
  });

  it("points to Instagram when there is no shop link or note", () => {
    expect(buyAction({ soldOut: false }, INSTAGRAM)).toEqual({
      label: "ASK ON INSTAGRAM",
      href: INSTAGRAM,
    });
  });

  it("says sold out once sold out, whatever else is set", () => {
    expect(buyAction({ soldOut: true, buyUrl: SHOP, buyNote: NOTE }, INSTAGRAM)).toEqual({
      label: "SOLD OUT",
      soldOut: true,
    });
  });
});
