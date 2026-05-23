import client from "@/query/client";
import { GET_TOP_PICKS_PRODUCTS } from "@/query/query";

export const getTopPicksProductsById = async (productId: any) => {
  try {
    const response = await client.query({
      query: GET_TOP_PICKS_PRODUCTS,
      variables: {
        productId: productId,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING TOP PICKS RECOMMENDED PRODUCTS ::", error);
  }
};
