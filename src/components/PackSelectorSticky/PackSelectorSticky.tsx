//@ts-nocheck

"use client";
import { selectedQuantityAtom } from "@/store/quantityAtom";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function PackSelectorSticky({
  selectOption,
  open,
  setOpen,
}: Props) {
  const [selectedQuantity, setSelectedQuantity] = useAtom(selectedQuantityAtom);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!selectOption || selectOption.length === 0) {
    return (
      <div className="w-full p-4 text-center text-gray-500">
        No variant available
      </div>
    );
  }

  const isDefaultVariant =
    selectedQuantity?.label?.toLowerCase() === "default title";

  return (
    <div className="flex w-full items-center justify-between gap-4 bg-white px-5.5 pt-4.75 pb-8.5 lg:hidden">
      {!isDefaultVariant && (
        <div className="relative w-44" ref={ref}>
          <div
            onClick={() => setOpen(!open)}
            className={`rounded-md border px-2.75 py-2 text-[#AF431D] ${
              open
                ? "rounded-t-none border-t-transparent bg-white"
                : "bg-[#FFF6EC]"
            } flex cursor-pointer items-center justify-between border-[#D0622354]/33`}
          >
            <span>{selectedQuantity?.label}</span>

            <ChevronDown
              className={clsx(
                "h-4 w-4 transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </div>

          {open && (
            <div className="absolute -top-[calc(100%+46px)] left-0 z-10 mt-2 w-full rounded-t-lg border border-b-0 border-[#FFEBD3] bg-white text-[#AF431D]">
              {selectOption?.map((variant) => (
                <div
                  key={variant.variantId}
                  onClick={() => {
                    setSelectedQuantity(variant);
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-xl px-2.75 py-2 hover:bg-[#FFF6EC]"
                >
                  {variant.label}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Buy Button */}
      <div
        className={clsx("rounded-lg", isDefaultVariant ? "w-full" : "w-[50%]")}
      >
        <button className="w-full cursor-pointer rounded-xl bg-[#af431d] px-6 py-2 text-[16px] font-medium! tracking-wider whitespace-nowrap text-white">
          BUY NOW (₹{Math.abs(selectedQuantity?.price?.amount)}/-)
        </button>
      </div>
    </div>
  );
}
