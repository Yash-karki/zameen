export function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${Number(
      (price / 10000000).toFixed(2)
    )} Cr`;
  }

  if (price >= 100000) {
    return `₹${Number(
      (price / 100000).toFixed(2)
    )} Lakh`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}