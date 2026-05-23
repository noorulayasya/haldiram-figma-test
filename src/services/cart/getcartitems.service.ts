import client from "@/query/client";
import { GET_CART_ITEMS } from "@/query/query";
import { CartAPI, GetCartApiResponse } from "@/types/types";

export const cartitems = async (id: string): Promise<CartAPI | null> => {
  try {
    const response = await client.query<GetCartApiResponse>({
      query: GET_CART_ITEMS,
      variables: { cartId: id },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: { cache: "no-store" },
      },
    });

    if (!response.data?.cart) {
      throw new Error("Cart not found");
    }

    return response.data.cart;
  } catch (error) {
    console.error("ERROR IN GETTING CART ITEMS ::", error);
    throw error;
  }
};
