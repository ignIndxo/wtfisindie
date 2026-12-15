const CLUB_PREFIX = /^\s*WTF\s+IS\s+INDIE\??[\s:–-]*/i;
const EMOJI = /[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}‍️⃣]/gu;

/** "WTF IS INDIE? BLUR SPECIAL! 🍋" becomes "BLUR SPECIAL". */
export function shortEventName(title: string): string {
  const short = title
    .replace(CLUB_PREFIX, "")
    .replace(EMOJI, "")
    .replace(/\s+/g, " ")
    .replace(/[\s!]+$/, "")
    .trim();
  // A title that is only the club name or emoji is better left as it is.
  return short || title.trim();
}

interface TickerContent {
  /** The next upcoming event's title, for the tickets message. */
  nextEventTitle?: string;
  /** The newest zine article's title, for the zine message. */
  latestZineTitle?: string;
}

/** The scrolling banner messages. Each live message is left out when it has nothing to show. */
export function buildTickerItems({ nextEventTitle, latestZineTitle }: TickerContent) {
  return [
    ...(nextEventTitle ? [`${shortEventName(nextEventTitle).toUpperCase()} TICKETS OUT`] : []),
    "BEST CLUB NIGHT IN SOUTHAMPTON",
    ...(latestZineTitle ? [`NEW IN THE ZINE: ${latestZineTitle.toUpperCase()}`] : []),
  ];
}
