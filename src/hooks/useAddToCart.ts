"use client";

import { useAtom } from "jotai";
import { cartAtom, isCartLoadingAtom } from "@/store/cart";
import { handleCartAction } from "@/utils/handleAddToCart";
import { Cart } from "@/types/types";
import { useNotification } from "@/Context/NotificationContext";
import { stockMapAtom } from "@/store/stockMap";

export function useAddToCart() {
  const [cart, setCart] = useAtom(cartAtom);
  const [, setIsLoading] = useAtom(isCartLoadingAtom);
  const { showNotification } = useNotification();
  const [, setStockMap] = useAtom(stockMapAtom);

  const areAttributesEqual = (lineAttrs, currentAttrs) => {
    if (!currentAttrs) return lineAttrs.length === 0;
    if (lineAttrs.length !== currentAttrs.length) return false;

    return currentAttrs.every((attr) =>
      lineAttrs.some(
        (lineAttr) => lineAttr.key === attr.key && lineAttr.value === attr.value
      )
    );
  };

  const addToCart = async (
    variantId: string,
    quantity: number,
    attributes = []
  ) => {
    setIsLoading(true);

    const existingLine = cart?.lines?.edges?.find((edge) => {
      const isSameVariant = edge.node.merchandise.id === variantId;
      const lineAttrs =
        edge?.node?.attributes?.map(({ __typename, ...rest }) => rest) || [];

      return isSameVariant && areAttributesEqual(lineAttrs, attributes);
    });

    let actionType: "CREATE_AND_ADD" | "ADD" | "UPDATE" | "REMOVE";

    if (!cart) {
      actionType = "CREATE_AND_ADD";
    } else if (existingLine) {
      actionType = quantity > 0 ? "UPDATE" : "REMOVE";
    } else {
      if (quantity > 0) {
        actionType = "ADD";
      } else {
        setIsLoading(false);
        return;
      }
    }

    try {
      const updatedCart: Cart = await handleCartAction({
        type: actionType,
        cartId: cart?.id,
        variantId,
        quantity,
        cartLineId: existingLine?.node.id,
        attributes,
      });

      setCart(updatedCart);

      if (updatedCart?.id) {
        const res = await fetch("/api/validate-cart", {
          method: "POST",
          body: JSON.stringify({ cart: updatedCart }),
        });

        let data: any = null;

        try {
          data = await res.json();
        } catch (e) {
          console.error("Invalid stockMap response");
        }

        if (data?.stockMap) {
          setStockMap(data.stockMap);
        }
      }

      const messages: Record<
        typeof actionType,
        { text: string; type: "success" | "info" | "warning" }
      > = {
        CREATE_AND_ADD: {
          text: "Cart created and item added!",
          type: "success",
        },
        ADD: { text: "Item added to your cart", type: "success" },
        UPDATE: {
          text: "Quantity updated successfully",
          type: "success",
        },
        REMOVE: { text: "Item removed from cart", type: "info" },
      };

      const result = messages[actionType];
      showNotification(result.text, result.type);
    } catch (error) {
      console.error("Cart Action Failed:", error);
      showNotification(
        "We couldn't update your cart. Please try again.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { addToCart };
}
