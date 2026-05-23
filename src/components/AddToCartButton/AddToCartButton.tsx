"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Minus } from "lucide-react";
import { useAddToCart } from "@/hooks/useAddToCart";
import { useAtom, useAtomValue } from "jotai";
import { cartAtom } from "@/store/cart";
import type { AddToCartBtnProps } from "@/types/types";
import { selectedPoojaThaliAtom } from "@/store/poojaThaliAtom";
import { selectedCardAtom, messageAtom } from "@/store/noteCardAndMessage";
import { stockMapAtom } from "@/store/stockMap";

export default function AddToCartButton({
  variant = "default",
  buttonTitle = "Add",
  includeAddon = false,
  productId,
  lineId,
  initialAttributes,
  extraClasses = "",
  customRadius,
  disabled,
  maxQuantity,
  zeroPaddingInPlusMinusBtns = false,
  extraClassPlusMinusBtns = "",
}: AddToCartBtnProps) {
  const { addToCart } = useAddToCart();
  const [cart] = useAtom(cartAtom);
  const [stockMap] = useAtom(stockMapAtom);
  const stockLimit = stockMap?.[productId] ?? maxQuantity;

  const selectedThali = useAtomValue(selectedPoojaThaliAtom);
  const selectedCard = useAtomValue(selectedCardAtom);
  const message = useAtomValue(messageAtom);

  const currentAttributes =
    initialAttributes ||
    (() => {
      const attrs = [];
      if (selectedCard && message?.trim()) {
        attrs.push({ key: "Card Type", value: selectedCard.label });
        attrs.push({ key: "Message", value: message.trim() });
      }
      if (includeAddon && selectedThali?.label) {
        attrs.push({ key: "addon", value: selectedThali.label });
      }
      return attrs;
    })();

  const existingLine = cart?.lines?.edges?.find((edge) => {
    if (lineId && edge.node.id === lineId) return true;

    const isSameProduct = edge.node.merchandise.id === productId;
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

  const [quantity, setQuantity] = useState(cartQuantity);
  const isFirstRender = useRef(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setQuantity(cartQuantity);
  }, [cartQuantity, productId, JSON.stringify(currentAttributes)]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      if (quantity !== cartQuantity) {
        await addToCart(productId, quantity, currentAttributes);
      }
    }, 300);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [quantity, cartQuantity, productId, JSON.stringify(currentAttributes)]);

  const handleIncrement = () => {
    if (stockLimit !== undefined && quantity >= stockLimit) return;

    const next = quantity + 1;
    setQuantity(next);
  };

  const handleDecrement = () => {
    const next = quantity > 0 ? quantity - 1 : 0;
    setQuantity(next);
  };

  const addBtnColor =
    variant === "primary"
      ? "bg-white text-primary border border-primary"
      : "bg-default text-white";
  const counterColor =
    variant === "primary"
      ? "bg-white border-[1.5px] border-primary"
      : "bg-white";
  const iconColor = variant === "primary" ? "text-primary" : "text-[#FFFFFF]";
  const sideBtnColor =
    variant === "primary" ? "text-primary" : "bg-default text-white";

  if (quantity === 0) {
    return (
      <button
        disabled={disabled || (stockLimit !== undefined && stockLimit === 0)}
        onClick={handleIncrement}
        className={`${addBtnColor} flex w-full cursor-pointer items-center justify-center gap-3 ${
          customRadius ?? (variant === "default" ? "rounded-xl" : "rounded-sm")
        } px-2 py-3 text-[14px] leading-[100%] font-medium tracking-[4%] uppercase transition-all active:scale-95 md:text-[20px]/6 ${stockLimit !== undefined && stockLimit === 0 && "cursor-not-allowed! opacity-50"} ${extraClasses}`}
      >
        <span>{buttonTitle}</span>
        <Plus size={16} strokeWidth={3} className={iconColor} />
      </button>
    );
  }

  return (
    <div
      className={`${counterColor} flex h-10 w-full items-center justify-between overflow-hidden md:h-12 ${
        variant === "default" ? "rounded-xl" : "rounded-sm"
      } ${extraClasses}`}
    >
      <button
        disabled={disabled}
        onClick={handleDecrement}
        className={`${sideBtnColor} flex h-full w-12 cursor-pointer items-center justify-center ${
          zeroPaddingInPlusMinusBtns ? "p-0" : "p-2.5"
        } ${extraClassPlusMinusBtns}`}
      >
        <Minus size={16} strokeWidth={3} />
      </button>
      <span
        className={`text-center text-[16px]/4 font-medium tabular-nums ${
          variant === "primary" ? "text-primary" : "text-primary"
        }`}
      >
        {quantity}
      </span>
      <button
        disabled={
          disabled || (stockLimit !== undefined && quantity >= stockLimit)
        }
        onClick={handleIncrement}
        className={`${sideBtnColor} flex h-full w-12 cursor-pointer items-center justify-center ${
          zeroPaddingInPlusMinusBtns ? "p-0" : "p-2.5"
        } ${
          stockLimit !== undefined && quantity >= stockLimit
            ? "cursor-not-allowed opacity-50"
            : ""
        } ${extraClassPlusMinusBtns}`}
      >
        <Plus size={16} strokeWidth={3} />
      </button>
    </div>
  );
}
