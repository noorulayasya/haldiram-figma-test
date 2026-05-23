import client from "@/query/client";
import { CREATE_CART } from "@/query/query";
import type { CartCreateResponse, CreateCartParams, Cart } from "@/types/types";
import { mapCartLinesWithGST } from "@/utils/convertPriceInCartAPIs";

export const createCartService = async (
  variables: CreateCartParams
): Promise<Cart> => {
  try {
    const response = await client.mutate<CartCreateResponse>({
      mutation: CREATE_CART,
      variables,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data?.cartCreate;

    if (!data) {
      throw new Error("No response from cartCreate");
    }

    if (data.userErrors?.length) {
      throw new Error(data.userErrors[0].message);
    }

    if (!data.cart) {
      throw new Error("Cart creation failed");
    }

    const mapped = mapCartLinesWithGST(data.cart.lines, data.cart.cost);

    return {
      ...data.cart,
      lines: mapped.lines,
      cost: mapped.cost,
    };
  } catch (error) {
    console.error("ERROR IN CREATING CART ::", error);
    throw error;
  }
};
