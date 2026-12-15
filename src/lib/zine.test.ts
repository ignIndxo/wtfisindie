import { describe, expect, it } from "vitest";
import { newestFirst } from "./zine";

const article = (title: string, added: string) => ({ data: { title, added: new Date(added) } });
const titles = (articles: ReturnType<typeof article>[]) =>
  newestFirst(articles).map((a) => a.data.title);

describe("newestFirst", () => {
  it("puts the most recently added article first", () => {
    expect(titles([article("Old", "2026-01-01"), article("New", "2026-11-25")])).toEqual([
      "New",
      "Old",
    ]);
  });

  it("orders articles added the same day by title", () => {
    expect(titles([article("B", "2026-11-25"), article("A", "2026-11-25")])).toEqual(["A", "B"]);
  });

  it("does not reorder the list it was given", () => {
    const list = [article("Old", "2026-01-01"), article("New", "2026-11-25")];
    newestFirst(list);
    expect(list.map((a) => a.data.title)).toEqual(["Old", "New"]);
  });
});
