//@ts-nocheck

export const orderTrackingWrapper = (response: any) => {
  // Step 1: safely extract orders
  const orders = response?.data?.orders?.edges?.map((e: any) => e.node) || [];

  return {
    // get all orders
    getAll: () => orders,

    // filter paid orders
    getPaid: () =>
      orders.filter((o: any) => o.displayFinancialStatus === "PAID"),

    // filter refunded orders
    getRefunded: () =>
      orders.filter((o: any) => o.displayFinancialStatus === "REFUNDED"),

    // filter fulfilled orders
    getFulfilled: () =>
      orders.filter((o: any) => o.displayFulfillmentStatus === "FULFILLED"),

    // find order by tracking number (SAFE)
    findByTracking: (trackingNumber: string) => {
      return orders.find((order: any) =>
        order.fulfillments?.some((f: any) =>
          f.trackingInfo?.some((t: any) => t.number === trackingNumber)
        )
      );
    },

    // simplify order (SAFE + IMPROVED)
    format: (order: any) => ({
      id: order?.id,
      number: order?.name,
      createdAt: order?.createdAt,

      amount: order?.totalPriceSet?.shopMoney?.amount,
      currency: order?.totalPriceSet?.shopMoney?.currencyCode,

      financialStatus: order?.displayFinancialStatus,
      fulfillmentStatus: order?.displayFulfillmentStatus,

      trackingNumbers:
        order?.fulfillments?.flatMap((f: any) =>
          f.trackingInfo?.map((t: any) => t.number)
        ) || [],

      // extra useful data (VERY IMPORTANT)
      trackingInfo: order?.fulfillments?.[0]?.trackingInfo?.[0] || null,
    }),
  };
};
