import client from "@/query/client";
import { ADD_TO_CART } from "@/query/query";
import type {
  AddToCartVariables,
  CartLinesAddResponse,
  Cart,
} from "@/types/types";
import { mapCartLinesWithGST } from "@/utils/convertPriceInCartAPIs";

export const addToCart = async (
  variables: AddToCartVariables
): Promise<Cart> => {
  try {
    const response = await client.mutate<CartLinesAddResponse>({
      mutation: ADD_TO_CART,
      variables,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data?.cartLinesAdd;

    if (!data) {
      throw new Error("No response from cartLinesAdd");
    }

    if (data.userErrors?.length) {
      throw new Error(data.userErrors[0].message);
    }

    if (!data.cart) {
      throw new Error("Cart not returned from cartLinesAdd");
    }

    const mapped = mapCartLinesWithGST(data.cart.lines, data.cart.cost);

    return {
      ...data.cart,
      lines: mapped.lines,
      cost: mapped.cost,
    };
  } catch (error) {
    console.error("ERROR IN ADDING ITEM TO CART ::", error);
    throw error;
  }
};
