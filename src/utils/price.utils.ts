export const getDynamicPriceRange = (products: any[]) => {
  if (!products?.length) return [0, 0];

  const prices = products
    .map((p: any) => Number(p.price))
    .filter((p: number) => !isNaN(p) && p > 0);

  if (!prices.length) return [0, 0];

  const min = Math.floor(Math.min(...prices));
  const max = Math.ceil(Math.max(...prices));

  return [min, max];
};
