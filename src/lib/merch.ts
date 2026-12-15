export interface BuyAction {
  label: string;
  /** Where the button goes. None when there is nothing to click. */
  href?: string;
  soldOut?: boolean;
}

/**
 * What to show for buying a product. A site like this can't take payments
 * itself, so it links to a shop, shows a note (such as "buy it in person on the
 * night"), points people to Instagram, or says it has sold out.
 */
export function buyAction(
  product: { soldOut: boolean; buyUrl?: string; buyNote?: string },
  instagramUrl: string,
): BuyAction {
  if (product.soldOut) return { label: "SOLD OUT", soldOut: true };
  if (product.buyUrl) return { label: "BUY IT", href: product.buyUrl };
  if (product.buyNote) return { label: product.buyNote };
  return { label: "ASK ON INSTAGRAM", href: instagramUrl };
}
