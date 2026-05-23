"use client";

import { atom, useAtom, useAtomValue } from "jotai";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import Button from "../Button/Button";
import { selectedQuantityAtom } from "@/store/quantityAtom";
import { priceAtom } from "@/store/priceAtom";
import { statusAtom } from "@/store/deliveryAtom";
import { cartAtom } from "@/store/cart";
import { selectedPoojaThaliAtom } from "@/store/poojaThaliAtom";
import { selectedCardAtom, messageAtom } from "@/store/noteCardAndMessage";

export default function ProductActionSection({ availableForSaleData }: any) {
  const [selectedQuantity] = useAtom(selectedQuantityAtom);
  const [status] = useAtom(statusAtom);
  const [price] = useAtom(priceAtom);
  const [cart] = useAtom(cartAtom);

  const selectedThali = useAtomValue(selectedPoojaThaliAtom);
  const selectedCard = useAtomValue(selectedCardAtom);
  const message = useAtomValue(messageAtom);
  const formatPrice = (price: number, withSuffix = true) =>
    withSuffix ? `₹${price}/-` : `₹${price}`;

  const sellingPrice = selectedQuantity?.price?.amount
    ? Math.round(Number(selectedQuantity.price.amount))
    : undefined;

  const variantId = selectedQuantity?.variantId;
  const isDisabled = status === "not_available" || !variantId;

  const currentAttributes = (() => {
    const attrs = [];
    if (selectedCard && message?.trim()) {
      attrs.push({ key: "Card Type", value: selectedCard.label });
      attrs.push({ key: "Message", value: message.trim() });
    }
    if (selectedThali?.label) {
      attrs.push({ key: "addon", value: selectedThali.label });
    }
    return attrs;
  })();

  const existingLine = cart?.lines?.edges?.find((edge) => {
    const isSameProduct = edge.node.merchandise.id === variantId;
    const lineAttrs =
      edge?.node?.attributes?.map(({ __typename, ...rest }) => rest) || [];

    const match =
      currentAttributes.length === lineAttrs.length &&
      currentAttributes.every((curr) =>
        lineAttrs.some(
          (line) => line.key === curr.key && line.value === curr.value
        )
      );

    return isSameProduct && match;
  });

  let cartQuantity = existingLine?.node.quantity ?? 0;

  return (
    <section
      className={`grid grid-cols-1 gap-4 md:grid-cols-2 md:py-2.5 ${
        isDisabled ? "pointer-events-none opacity-50" : ""
      }`}
    >
      {availableForSaleData ? (
        <>
          {/* ADD TO CART */}
          <div>
            <AddToCartButton
              productId={variantId}
              variant="primary"
              extraClasses={`h-12.5! rounded-xl! md:text-[16px]! text-[16px]! ${
                isDisabled || selectedQuantity?.quantityAvailable === 0
                  ? "opacity-50 cursor-not-allowed!"
                  : ""
              }`}
              buttonTitle="ADD TO CART"
              disabled={isDisabled || selectedQuantity?.quantityAvailable === 0}
              includeAddon={true}
              maxQuantity={selectedQuantity?.quantityAvailable}
            />
          </div>

          {/* BUY NOW */}
          {cartQuantity === 0 ? (
            <Button
              productId={variantId}
              runAddToCartFlag={true}
              variant="buyNow"
              disabled={isDisabled || selectedQuantity?.quantityAvailable === 0}
              className={`rounded-xl md:text-[16px]! ${isDisabled || selectedQuantity?.quantityAvailable === 0 ? "cursor-not-allowed! opacity-50" : "cursor-pointer"}`}
            >
              Buy Now
              {sellingPrice && (
                <span className="ml-2 inline text-white md:inline-block">
                  ( {formatPrice(price)} )
                </span>
              )}
            </Button>
          ) : (
            <Button
              productId={variantId}
              variant="buyNow"
              disabled={isDisabled || selectedQuantity?.quantityAvailable === 0}
              className={`rounded-xl md:text-[16px]! ${isDisabled || selectedQuantity?.quantityAvailable === 0 ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
            >
              Checkout
            </Button>
          )}
        </>
      ) : (
        /* OUT OF STOCK */
        <button
          disabled
          className="col-span-2 w-full cursor-not-allowed rounded-xl bg-gray-300 py-4 text-gray-600"
        >
          Out of Stock
        </button>
      )}
    </section>
  );
}
