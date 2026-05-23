import client from "@/query/client";
import { UPDATE_CART } from "@/query/query";
import { UpdateQuantityApiResponse, UpdateQuantityParams } from "@/types/types";
import { mapCartLinesWithGST } from "@/utils/convertPriceInCartAPIs";

export const updateQuantityService = async ({
  cartId,
  lines,
}: UpdateQuantityParams) => {
  try {
    const response = await client.mutate<UpdateQuantityApiResponse>({
      mutation: UPDATE_CART,
      variables: {
        cartId,
        lines,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data?.cartLinesUpdate;

    if (!data) {
      throw new Error("No response from cartLinesUpdate");
    }

    if (data.userErrors.length > 0) {
      console.error("Shopify User Errors:", data.userErrors);
      throw new Error(data.userErrors[0].message);
    }

    if (!data.cart) {
      throw new Error("Cart not returned from cartLinesUpdate");
    }

    const cart = data.cart;

    const mapped = mapCartLinesWithGST(cart.lines, cart.cost);

    return {
      ...cart,
      lines: mapped.lines,
      cost: mapped.cost,
    };
  } catch (error) {
    console.error("UPDATE QUANTITY ERROR ::", error);
    throw error;
  }
};
