import { applyGST } from "./common.utils";

export const mapDirectVariantsWithGST = (
  variants: any[],
  gstRate?: number | null
) => {
  if (!variants || !Array.isArray(variants)) return [];

  return variants.map((variant) => {
    if (variant.price?._gstApplied) return variant;
    return {
      ...variant,
      price: variant.price
        ? {
            ...variant.price,
            amount: applyGST(variant.price.amount, gstRate),
            _gstApplied: true,
          }
        : null,
      basePrice: variant.price
        ? {
            amount: variant.price.amount ?? "0",
            currencyCode: variant.price.currencyCode,
            __typename: "MoneyV2",
          }
        : null,
    };
  });
};
