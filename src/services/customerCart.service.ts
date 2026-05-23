import client from "@/query/client";
import {
  GET_CUSTOMER_ACTIVE_CART,
  CREATE_CART,
  ATTACH_CUSTOMER_TO_CART,
} from "@/query/query";
import { isCartValid } from "@/services/cart/isCartValid.service";

export const ensureCustomerCart = async (token: string) => {
  try {
    const res = await client.query({
      query: GET_CUSTOMER_ACTIVE_CART,
      variables: { token },
      fetchPolicy: "no-cache",
    });

    const customer = res.data?.customer;
    const existingCartId = customer?.activeCart?.value;
    const customerId = customer?.id;

    if (existingCartId) {
      const valid = await isCartValid(existingCartId);
      if (valid) {
        return existingCartId;
      }
    }

    const createRes = await client.mutate({
      mutation: CREATE_CART,
    });

    const newCartId = createRes.data?.cartCreate?.cart?.id;
    if (!newCartId) throw new Error("Cart creation failed");

    const attachRes = await client.mutate({
      mutation: ATTACH_CUSTOMER_TO_CART,
      variables: {
        cartId: newCartId,
        token,
      },
    });

    if (attachRes.data?.cartBuyerIdentityUpdate?.userErrors?.length) {
      throw new Error("Buyer Identity attachment failed");
    }

    await fetch("/api/set-cart-metafield", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId,
        cartId: newCartId,
      }),
    });

    return newCartId;
  } catch (error) {
    console.error("ENSURE CUSTOMER CART ERROR:", error);
    throw error;
  }
};
