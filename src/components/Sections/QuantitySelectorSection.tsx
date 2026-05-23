"use client";

import clsx from "clsx";
import QuantitySelector from "../QuantitySelector/QuantitySelector";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { selectedQuantityAtom } from "@/store/quantityAtom";
import { QuantityOption } from "@/types/types";

const QuantitySelectorSection = ({ options, className }: any) => {
  const [selectedQuantity, setSelectedQuantity] = useAtom(selectedQuantityAtom);

  useEffect(() => {
    if (!options?.length) return;

    const firstAvailable = options.find(
      (option: QuantityOption) => option.available
    );

    setSelectedQuantity(firstAvailable || options[0]);
  }, [options, setSelectedQuantity]);

  const hasOnlyDefaultVariant =
    options?.length === 1 && options?.[0]?.label === "Default Title";

  if (!options?.length || hasOnlyDefaultVariant) return null;

  return (
    <div className={clsx("flex flex-col gap-2 md:mt-1.5", className)}>
      <p className="text-[12px]! font-medium text-[#1E1E1E] md:text-[20px]!">
        Quantity :
      </p>
      <QuantitySelector
        options={options}
        value={selectedQuantity?.value}
        onChange={(option) => setSelectedQuantity(option)}
      />
    </div>
  );
};

export default QuantitySelectorSection;
