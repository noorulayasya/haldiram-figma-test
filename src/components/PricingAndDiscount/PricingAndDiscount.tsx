"use client";
import React, { useEffect, useState } from "react";
import { PriceAndDiscountProps } from "@/types/types";
import Badge from "../Badge/Badge";
import { useAtom } from "jotai";
import { selectedQuantityAtom } from "@/store/quantityAtom";
import { priceAtom } from "@/store/priceAtom";
import { selectedPoojaThaliAtom } from "@/store/poojaThaliAtom";
import { extractPercentage, applyGST } from "@/utils/common.utils";

const formatPrice = (price?: number, withSuffix = true) =>
  price != null ? (withSuffix ? `₹${price}/-` : `₹${price}`) : "";

const PriceAndDiscount: React.FC<PriceAndDiscountProps> = ({
  variant,
  badgeLabel,
  badgeVariant = "primary",
  inclusiveText,
  gstTaxRate,
}) => {
  const [selectedQuantity] = useAtom(selectedQuantityAtom);
  const sellingPrice = selectedQuantity?.price?.amount;
  const [price, setPrice] = useAtom(priceAtom);
  const mrp = selectedQuantity?.compareAtPrice?.amount;
  const [selectedPoojaThaliOption] = useAtom(selectedPoojaThaliAtom);

  const gstRate = extractPercentage(gstTaxRate);

  // Starting From

  useEffect(() => {
    if (sellingPrice != null) {
      const addonPrice = selectedPoojaThaliOption?.price
        ? Number(selectedPoojaThaliOption.price)
        : 0;

      const basePrice = Number(sellingPrice) + addonPrice;

      const finalPrice = Number(applyGST(basePrice, gstRate));

      setPrice(finalPrice);
    }
  }, [sellingPrice, selectedPoojaThaliOption, gstRate, setPrice]);

  if (variant === "starting") {
    if (!sellingPrice) return null; // hide until price loads
    return (
      <p className="font-['Neue_Montreal'] text-[16.59px] leading-[1.18] font-normal tracking-[0.04em] text-[#1E1E1E]">
        Starting From{" "}
        <span className="text-[#751E00]">{formatPrice(sellingPrice)}</span>
      </p>
    );
  }

  // Regular / Discounted price display
  if (!sellingPrice) return null; // hide until price loads

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-4">
        <div className="pricewrapper flex items-center gap-2.5">
          {/* MRP (only for discounted) */}
          {variant === "discounted" && mrp && (
            <span className="text-[20px] leading-[114.9%] font-normal tracking-[4%] text-[#2E2E2E85] line-through opacity-56 md:text-2xl">
              {formatPrice(mrp, false)}
            </span>
          )}

          {/* Selling Price */}
          <div className={variant === "regular" ? "flex gap-1.5" : "flex"}>
            {mrp && variant === "regular" && (
              <span className="text-[20px] leading-[114.9%] font-normal tracking-[4%] text-[#AF431D] line-through opacity-[0.45] md:text-2xl lg:text-[24px]">
                {formatPrice(mrp, false)}
              </span>
            )}
            <span className="text-[24px] leading-[1.28] font-medium tracking-[4%] text-[#AF431D]">
              {formatPrice(price)}
            </span>
          </div>
        </div>

        <p
          className={
            variant === "discounted" && mrp
              ? "text-[20px] leading-[114.9%] font-light tracking-[4%] text-[#00000040]"
              : "hidden"
          }
        >
          |
        </p>

        {/* Badge */}
        {variant === "discounted" && badgeLabel && mrp && (
          <Badge label={badgeLabel} variant={badgeVariant} />
        )}
      </div>
      {inclusiveText && (
        <span className="text-xs text-gray-500 md:text-sm">
          {inclusiveText}
        </span>
      )}
    </div>
  );
};

export default PriceAndDiscount;
