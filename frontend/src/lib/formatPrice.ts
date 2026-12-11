// The catalogue stores prices in US dollars. Change this one number
// to update every price on the site.
export const USD_TO_INR = 93;

// Whole rupees, rounded up. Returns null when the product has no price.
export function toRupees(price: string | number | null | undefined) {
  const dollars = Number(price);
  if (!dollars || dollars <= 0) return null;
  // toFixed removes float noise (e.g. 0.1 * 93 = 9.300000000000002)
  return Math.ceil(Number((dollars * USD_TO_INR).toFixed(2)));
}

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatPrice(price: string | number | null | undefined) {
  const rupees = toRupees(price);
  return rupees === null ? "Price unavailable" : formatRupees(rupees);
}
