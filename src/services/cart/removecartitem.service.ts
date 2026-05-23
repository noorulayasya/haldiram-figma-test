import client from "@/query/client";
import { REMOVE_CART_ITEM } from "@/query/query";
import type { Cart, RemoveCartLinesApiResponse } from "@/types/types";
import { mapCartLinesWithGST } from "@/utils/convertPriceInCartAPIs";

export const removeCartItem = async (
  cartId: string,
  lineIds: string[]
): Promise<Cart> => {
  try {
    const response = await client.mutate<RemoveCartLinesApiResponse>({
      mutation: REMOVE_CART_ITEM,
      variables: {
        cartId,
        lineIds,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data?.cartLinesRemove;

    if (!data) {
      throw new Error("No response from cartLinesRemove");
    }

    if (data.userErrors?.length) {
      console.error("Shopify User Errors:", data.userErrors);
      throw new Error(data.userErrors[0].message);
    }

    if (!data.cart) {
      throw new Error("Cart not returned from cartLinesRemove");
    }

    const mapped = mapCartLinesWithGST(data.cart.lines, data.cart.cost);

    return {
      ...data.cart,
      lines: mapped.lines,
      cost: mapped.cost,
    };
  } catch (error) {
    console.error("ERROR IN REMOVING CART ITEM ::", error);
    throw error;
  }
};
