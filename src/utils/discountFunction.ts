export function getDiscountPercentage(
  actualPrice: number,
  discountedPrice: number
): number {
  if (!actualPrice || actualPrice <= 0) return 0;

  const difference = actualPrice - discountedPrice;
  const percentage = (difference / actualPrice) * 100;

  return Math.round(percentage);
}
