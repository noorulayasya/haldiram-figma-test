"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import SortByDropdown from "@/components/SortBy/Dropdown";
import { SortValue } from "@/types/types";
import { useAtom } from "jotai";
import {
  sortAtom,
  filterAtom,
  productsAtom,
  isFilterActiveAtom,
} from "@/store/FilterAtom";
import { collectionAtom, filterOptionsAtom } from "@/store/collectionAtoms";
import { siteCopyAtom } from "@/store/siteCopyAtom";
import { applyFiltersAndSort } from "@/utils/applyFiltersAndSort";
import { getCopy } from "@/utils/common.utils";

export default function SortByControl() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const [sortValue, setSortValue] = useAtom(sortAtom);
  const [currentFilters] = useAtom(filterAtom);
  const [, setProducts] = useAtom(productsAtom);
  const [, setIsFilterActive] = useAtom(isFilterActiveAtom);
  const [collectionHandle] = useAtom(collectionAtom);
  const [filterOptions] = useAtom(filterOptionsAtom);
  const [siteCopy] = useAtom(siteCopyAtom);

  const SORT_OPTIONS = [
    {
      label: getCopy(
        siteCopy,
        "custom.price_descending_label",
        "Price: High to Low"
      ),
      value: "PRICE_DESC",
    },
    {
      label: getCopy(
        siteCopy,
        "custom.price_ascending_label",
        "Price: Low to High"
      ),
      value: "PRICE_ASC",
    },
    {
      label: getCopy(
        siteCopy,
        "custom.bestselling_sort_by_label",
        "Bestselling"
      ),
      value: "BEST_SELLING",
    },
    {
      label: getCopy(siteCopy, "custom.new_arrival_label", "New Arrivals"),
      value: "CREATED_DESC",
    },
  ];

  const label =
    SORT_OPTIONS.find((o) => o.value === sortValue)?.label ||
    getCopy(siteCopy, "custom.sort_by_label", "Sort By");

  const handleChange = async (newValue: SortValue) => {
    if (newValue === sortValue) {
      setOpen(false);
      return;
    }

    setSortValue(newValue);
    setOpen(false);

    try {
      const productList = await applyFiltersAndSort({
        collectionHandle,
        filterState: {
          ...currentFilters,
          price:
            currentFilters.price[0] === 0 && currentFilters.price[1] === 0
              ? ([] as unknown as [number, number])
              : currentFilters.price,
        },
        sortValue: newValue,
        filterOptions,
      });

      setIsFilterActive(true);
      setProducts(productList);
    } catch (error) {
      console.error("Sort error:", error);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-[48px] w-full min-w-35.25 cursor-pointer items-center justify-between gap-[10px] rounded-xl border border-[#0000001A] bg-white px-4 py-[4px] text-[16px] leading-[132%] font-medium tracking-[0.08em] text-[#1E1E1E] md:w-93.25 lg:w-93.25 ${
          open ? "rounded-b-none border-b-0 text-[#707070]" : ""
        }`}
      >
        {label}
        <ChevronDown
          size={14}
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <SortByDropdown
        open={open}
        value={sortValue}
        options={SORT_OPTIONS}
        onClose={() => setOpen(false)}
        onChange={handleChange}
      />
    </div>
  );
}
