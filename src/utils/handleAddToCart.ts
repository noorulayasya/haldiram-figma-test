import { Cart, CartActionPayload } from "@/types/types";
import { addToCart } from "@/services/cart/addtocart.service";
import { createCartService } from "@/services/cart/createcart.service";
import { updateQuantityService } from "@/services/cart/updatequantity.service";
import { removeCartItem } from "@/services/cart/removecartitem.service";

export async function handleCartAction(
  payload: CartActionPayload
): Promise<Cart> {
  const { type, cartId, variantId, quantity, cartLineId, attributes } = payload;
  const finalAttributes = attributes.length > 0 ? attributes : undefined;

  switch (type) {
    case "CREATE_AND_ADD": {
      return createCartService({
        lines: [
          {
            merchandiseId: variantId,
            quantity,
            ...(finalAttributes && { attributes: finalAttributes }),
          },
        ],
      });
    }

    case "ADD": {
      if (!cartId) throw new Error("cartId required for ADD");

      return addToCart({
        cartId,
        lines: [
          {
            merchandiseId: variantId,
            quantity,
            ...(finalAttributes && { attributes: finalAttributes }),
          },
        ],
      });
    }

    case "UPDATE": {
      if (!cartId || !cartLineId)
        throw new Error("cartId & cartLineId required for UPDATE");

      return updateQuantityService({
        cartId,
        lines: [
          {
            id: cartLineId,
            quantity,
            ...(finalAttributes && { attributes: finalAttributes }),
          },
        ],
      });
    }

    case "REMOVE": {
      if (!cartId || !cartLineId)
        throw new Error("cartId & cartLineId required for REMOVE");

      return removeCartItem(cartId, [cartLineId]);
    }

    default:
      throw new Error("Invalid cart action");
  }
}
