import { fetchCart } from "@/services/cart/getCart.service";

export const isCartValid = async (cartId: string) => {
  try {
    if (!cartId) return false;

    const cart = await fetchCart(cartId);

    if (!cart) {
      return false;
    }

    if (!cart?.checkoutUrl) {
      return false;
    }

    return true;
  } catch (err) {
    return false;
  }
};
