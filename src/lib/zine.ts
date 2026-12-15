interface DatedArticle {
  data: { added: Date; title: string };
}

/** Most recently added first; articles added the same day go by title. */
export function newestFirst<T extends DatedArticle>(articles: T[]): T[] {
  return [...articles].sort(
    (a, b) =>
      b.data.added.getTime() - a.data.added.getTime() || a.data.title.localeCompare(b.data.title),
  );
}
