import { extractPercentage, applyGST } from "@/utils/common.utils";

export const mapCartLinesWithGST = (lines: any, cost?: any) => {
  if (!lines?.edges || !Array.isArray(lines.edges)) {
    return { lines, cost };
  }

  let computedSubtotal = cost.subtotalAmount?.amount
    ? Number(cost.subtotalAmount.amount)
    : 0;

  const extractAddonPrice = (value?: string) => {
    if (!value) return 0;

    const match = value.match(/\((\d+)\s*₹\)/);
    return match ? Number(match[1]) : 0;
  };

  const updatedEdges = lines.edges.map((edge: any, index: number) => {
    if (!edge?.node?.merchandise) return edge;

    const poojaThaliAmount = extractAddonPrice(
      edge?.node?.attributes?.find((a: any) => a.key === "addon")?.value
    );

    const node = edge.node;
    const variant = node.merchandise;

    const addonAttr = node?.attributes?.find((a: any) => a.key === "addon");

    const lineAddon = addonAttr ? poojaThaliAmount : 0;

    const gstRate = extractPercentage(variant?.product?.gstTaxClass?.value);

    const baseAmount = Number(variant?.price?.amount || 0);

    if (variant?.price?._gstApplied) {
      const price = Number(variant.price.amount || 0);
      computedSubtotal += price * (node.quantity || 0);
      return edge;
    }

    const gstAmount = Number(applyGST(baseAmount, gstRate));

    computedSubtotal += (gstAmount - baseAmount) * (node.quantity || 0);

    return {
      ...edge,
      node: {
        ...node,
        merchandise: {
          ...variant,

          price: variant.price
            ? {
                ...variant.price,
                amount: Math.round(gstAmount + lineAddon).toString(),
                _gstApplied: true,
              }
            : null,

          basePrice: variant.price
            ? {
                amount: variant.price.amount,
                currencyCode: variant.price.currencyCode,
                __typename: "MoneyV2",
              }
            : null,
        },
      },
    };
  });

  const originalSubtotalAmount = cost?.subtotalAmount
    ? { ...cost.subtotalAmount }
    : null;

  const updatedCost = cost
    ? {
        ...cost,

        subtotalAmount: cost.subtotalAmount
          ? {
              ...cost.subtotalAmount,
              amount: Math.round(computedSubtotal).toString(),
            }
          : cost.subtotalAmount,

        originalSubtotalAmount: originalSubtotalAmount,
      }
    : cost;

  return {
    lines: {
      ...lines,
      edges: updatedEdges,
    },
    cost: updatedCost,
  };
};
