# WTF is Indie?

Website for WTF is Indie?, Southampton's indie night. Built with
[Astro](https://astro.build) (static output) and Tailwind CSS 4.

## Commands

Requires Node 24 (see `.nvmrc`). On a fresh copy, run `npm run scrape` before
`npm run dev` or `npm run build`: the site needs the fetched events. Run it again
whenever you want the latest ones.

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run build`   | Build the static site to `dist/`        |
| `npm run preview` | Preview the built site locally          |
| `npm test`        | Run the tests                           |
| `npm run scrape`  | Fetch events from Fatsoma               |

## Adding a zine article

Make a folder in `src/content/zine/`. Its name becomes the web address
(`/zine/<folder-name>/`), so use lower-case words joined by hyphens. Inside it,
put the photos and an `index.md`:

```markdown
---
title: The header
section: Live review
author: Writer's name
teaser: A sentence or two for the home page.
added: 2026-11-25
photos:
  - file: ./photo.jpg
    alt: What the photo shows, for people who can't see it
    caption: Optional caption
---

The main text. Leave a blank line between paragraphs.
```

The article with the latest `added` date is featured on the home page, and older
ones are listed under it.

Write in normal sentence case; the design decides what appears in capitals. This
repository is public, so only add words and photos that can be published.

## Adding gallery photos

Make a folder in `src/content/gallery/` for the night, named with its date and a
name: `2026-12-10-winter-wunderland`. Put the chosen photos in it (JPG, PNG or
WebP); there is nothing else to fill in.

- The folder name sets the caption: "WINTER WUNDERLAND / 10 DEC 2026".
- Newest nights come first, and a night's photos go in file-name order.
- The home page shows the four newest photos; `/photos/` shows every night.
- Photos are resized automatically.
- A badly named folder stops the build and says which one to rename.
- Until there are photos, the home page shows labelled placeholders.

Pick a few of the best photos from each night rather than a whole album. This
repository is public, so only add photos the club may publish and that the people
in them would be happy to see.

## Adding merch

Make a folder in `src/content/merch/` for the product, with its photos and an
`index.md`:

```markdown
---
title: WTF is Indie? T-shirt
price: "£20"
sizes: [S, M, L, XL]
buyUrl: https://example.com/the-shop-page
buyNote: Buy it in person on the night.
added: 2026-12-15
photos:
  - file: ./front.jpg
    alt: What the photo shows, for people who can't see it
  - file: ./back.jpg
    alt: The back of the t-shirt
---

A few lines about the product. Leave a blank line between paragraphs.
```

- `price`, `sizes`, `buyUrl`, `buyNote` and the description under the `---` are
  optional. The price is shown as written.
- The site can't take payments itself. `buyUrl` is where the button goes (a shop
  page). Without one, a `buyNote` such as `Buy it in person on the night.` is shown
  instead of a button; with neither, the button sends people to Instagram.
- Add `soldOut: true` to show "SOLD OUT" instead of a button.
- The first photo is the main one; the rest show as small pictures under it.
- A mistake (such as a `buyUrl` that isn't a web address) stops the build and says
  which field to fix. Until a product exists, the section shows a placeholder.

## Adding an event that is not on Fatsoma

Club nights come from Fatsoma automatically. For something else the club runs, such
as a quiz, add an entry to `src/config/other-events.ts`: copy the one that is there
and change its title, times, venue, link and `detail` line.

- Times are in UTC. In winter that is the same as UK time; in summer UK time is an
  hour ahead, so 7pm is `18:00`.
- The card shows the start time only. The end time just decides when the event comes
  off the site, so a rough finish time is fine.
- `url` is where the card links to. Use the Instagram post or any page about the event.
- It stays on the site until its end time passes, then drops off the next time the site
  is published (and straight away on a page that is already open). Old entries can be
  deleted later, but nothing breaks if they stay.
- The top bar's "tickets out" message only ever names a Fatsoma event.

## Publishing

Once this is on `main` and the repository's Pages source is set to "GitHub
Actions", the **Publish site** workflow fetches events, builds and publishes:

- every day at 06:17 UTC (GitHub may start it late);
- on every push to `main`;
- by hand: **Actions → Publish site → Run workflow**.

The daily and push runs accept a Fatsoma profile with no events, so a quiet week
publishes "Next night to be announced" and drops the ticket line from the top
bar. If a run fails, the live site stays as it was; open the failed run on the
Actions tab to see why. A run started by hand is strict about an empty list
unless "Publish even if Fatsoma lists no events" is ticked.

GitHub turns off scheduled workflows in a public repository after 60 days with no
repository activity. Re-enable it from the Actions tab.

## Structure

```
public/            copied to the build as-is (fonts, CNAME)
src/layouts/       page layouts
src/pages/         routes
src/styles/        global CSS and design tokens
```

## Font

NIGHTJUMP (italic), self-hosted from `public/fonts/` as WOFF2 with a TTF
fallback.
