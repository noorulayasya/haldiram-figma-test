"use client";

import { useState } from "react";
import clsx from "clsx";
import { QuantityOption, QuantitySelectorProps } from "@/types/types";
import { useAtom } from "jotai";
import { priceAtom } from "@/store/priceAtom";

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  options,
  value,
  defaultValue,
  onChange,
  className = "",
}) => {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState<number | undefined>(
    defaultValue ?? options?.[0]?.value
  );

  const [price, setPrice] = useAtom(priceAtom);

  const selectedValue = isControlled ? value : internalValue;

  const handleSelect = (option: QuantityOption) => {
    if (!isControlled) {
      setInternalValue(option.value);
    }

    setPrice(option?.price?.amount);

    onChange?.(option);
  };

  return (
    <>
      <div className="flex flex-wrap gap-3 md:gap-[15px]">
        {options.map((option) => {
          if (option.label === "Default Title") return null;
          const isActive = selectedValue === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                handleSelect(option);
                setPrice(option?.price?.amount);
              }}
              className={clsx(
                "cursor-pointer rounded border border-[#DEDEDE] p-1 text-[15px] transition md:text-[18px]",
                "leading-[128%] tracking-[4%]",
                isActive && "border-0 bg-[#FFEBD3] font-medium text-[#751E00]",
                !isActive && "border-[#DEDEDE] font-normal text-[#B5B5B5]",
                className
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {options &&
        options?.map((option, index) => {
          if (selectedValue == option.value) {
            return (
              <p key={index} className="text-[#AF431D]">
                {option.offerNote}
              </p>
            );
          }
        })}
    </>
  );
};

export default QuantitySelector;
