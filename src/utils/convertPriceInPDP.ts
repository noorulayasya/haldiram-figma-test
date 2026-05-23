import { applyGST } from "./common.utils";

export const mapVariantsWithGST = (
  variantEdges: any[],
  gstRate?: number | null
) => {
  if (!variantEdges || !Array.isArray(variantEdges)) return [];

  return variantEdges.map(({ node }: any) => {
    const price = node?.price;

    if (price?._gstApplied) {
      return {
        ...node,
        price,
        compareAtPrice: node.compareAtPrice ?? null,
      };
    }

    const baseAmount = Number(price?.amount || 0);
    const gstAmount = Number(applyGST(baseAmount, gstRate));

    return {
      ...node,
      price: price
        ? {
            ...price,
            amount: Math.round(gstAmount).toString(),

            _gstApplied: true,
          }
        : null,
      basePrice: price
        ? {
            amount: price.amount ?? "0",
            currencyCode: price.currencyCode,
            __typename: "MoneyV2",
          }
        : null,

      compareAtPrice: node.compareAtPrice ?? null,
    };
  });
};
