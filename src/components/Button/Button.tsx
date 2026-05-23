"use client";

import clsx from "clsx";
import { ButtonProps, ButtonVariant, VariantStyle } from "@/types/types";
import Link from "next/link";
import svg from "../../../public/Assets/Vector.svg";
import { useAddToCart } from "@/hooks/useAddToCart";
import { useAtom } from "jotai";
import { cartAtom } from "@/store/cart";
import { useAtomValue } from "jotai";
import { selectedPoojaThaliAtom } from "@/store/poojaThaliAtom";
import { selectedCardAtom, messageAtom } from "@/store/noteCardAndMessage";

export default function Button({
  children,
  runAddToCartFlag = false,
  variant = "primary",
  active = false,
  className,
  disabled,
  linkIcon,
  href,
  onClick,
  productId,
  ...props
}: ButtonProps) {
  const { addToCart } = useAddToCart();
  const [cart] = useAtom(cartAtom);
  const selectedThali = useAtomValue(selectedPoojaThaliAtom);
  const selectedCard = useAtomValue(selectedCardAtom);
  const message = useAtomValue(messageAtom);

  const base =
    "inline-flex items-center justify-center captalize font-medium tracking-[0.08em] transition-all duration-200 rounded-lg py-2 px-3 border";

  const BUTTON_VARIANTS: Record<ButtonVariant, VariantStyle> = {
    primary:
      "bg-[#AF431D]  captalize text-[#FFF6EC] border-orange-stroke hover:bg-orange-dark border-[#D0622354] text-sm",
    secondary:
      "bg-[#FFD0B3]  captalize text-[#751E00] border-orange-stroke hover:bg-orange-light border-[#D0622354] text-sm",
    addToCart:
      "bg-white  captalize text-[#751E00] border-[1.5px] border-[#751E00] hover:bg-[#FFF6EC]",
    buyNow:
      "bg-[#AF431D]  captalize text-white border border-transparent hover:bg-[#751E00]",
    link: "bg-transparent  captalize text-[#1E1E1E] underline underline-offset-[20%] decoration-[10%] text-[15px] leading-[150%] px-2 py-1 hover:opacity-80 border-none",
    arrowLink:
      "bg-transparent captalize text-[#1E1E1E] text-[15px] tracking-[0.04em] md:text-[18px] leading-[150%] px-0! py-1.25! rounded-none md:py-1.25! border-none",
  };

  const classes = clsx(
    base,
    BUTTON_VARIANTS[variant],
    {
      "opacity-60 cursor-not-allowed": disabled,
      "ring-1 ring-[--color-orange-dark]": active,
    },
    className
  );

  const computedLinkIcon =
    variant === "arrowLink" ? (
      <span className="ml-1.75">
        <img
          className="-rotate-45 transition-transform duration-300 group-hover:-rotate-45 md:rotate-0"
          src={svg.src}
          alt="Arrow Icon"
        />
      </span>
    ) : (
      linkIcon
    );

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

  const handleBuyNow = async () => {
    if (!productId) return;

    if (runAddToCartFlag) {
      // add product to cart
      await addToCart(productId, 1, currentAttributes);
    }

    if (!cart?.checkoutUrl) return;

    const origin = window.location.origin;
    const baseUrl = cart.checkoutUrl;

    const checkoutUrl = `${baseUrl}${
      baseUrl.includes("?") ? "&" : "?"
    }return_url=${origin}/order-success&cancel_url=${origin}/order-failure`;

    window.location.assign(checkoutUrl);
  };

  const handleClick = async () => {
    if (disabled) return;

    if (variant === "buyNow") {
      await handleBuyNow();
    }

    if (onClick) {
      onClick();
    }
  };

  // LINK MODE
  if (href) {
    return (
      <Link
        href={href}
        onClick={handleClick}
        aria-disabled={disabled}
        {...props}
        className="group flex w-fit items-center"
      >
        {variant === "arrowLink" ? (
          <span
            className={clsx(
              classes,
              "relative overflow-hidden md:inline-block"
            )}
          >
            <span className="relative z-10 tracking-[0.6px]">{children}</span>
            <span className="absolute bottom-1 left-0 h-0.5 w-full bg-current md:hidden" />
            <span className="absolute bottom-0 left-0 hidden h-0.5 w-full bg-current transition-transform delay-150 duration-500 ease-in-out group-hover:translate-x-full group-hover:delay-0 md:block" />
            <span className="absolute bottom-0 left-0 hidden h-0.5 w-full -translate-x-full bg-current transition-transform delay-0 duration-500 ease-in-out group-hover:translate-x-0 group-hover:delay-150 md:block" />
          </span>
        ) : (
          <span className={classes}>{children}</span>
        )}
        {computedLinkIcon && computedLinkIcon}
      </Link>
    );
  }

  // BUTTON MODE
  return (
    <button
      type="button"
      className={classes}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
