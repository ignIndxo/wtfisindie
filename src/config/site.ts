export const site = {
  name: "WTF is Indie?",
  city: "Southampton",
  fatsomaUrl: "https://www.fatsoma.com/p/wtfisindie",
  instagramUrl: "https://www.instagram.com/whatthefuckisindie",
  facebookUrl: "https://www.facebook.com/p/WTF-is-indie-100090503242826/",
  /** Credited under the gallery and on the hero photo. */
  photographer: { handle: "photosbyconnieli", url: "https://www.instagram.com/photosbyconnieli" },
  /** Shown in the footer: who built the website. */
  builder: { name: "Indigo W-G", url: "https://indigowg.com" },
  // Base64 so the address is never in the page HTML as plain text (spam bots).
  // Decoded in the browser only when someone interacts with the Contact link.
  contactEncoded: "d2hhdHRoZWhlbGxpc2luZGllQGdtYWlsLmNvbQ==",
} as const;

// Rooted at "/" so the links also work from pages other than the home page.
export const nav = [
  { label: "NIGHTS", href: "/#events" },
  { label: "THE ZINE", href: "/#zine" },
  { label: "PHOTOS", href: "/#gallery" },
  { label: "MERCH", href: "/#merch" },
] as const;
