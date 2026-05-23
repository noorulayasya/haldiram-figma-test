"use client";

import { useEffect, useState, useRef } from "react";
import FilterModal from "./FilterModal";
import { FilterState } from "@/types/types";
import filterIcon from "../../../public/Assets/filter.svg";
import { getDynamicPriceRange } from "@/utils/price.utils";
import { useAtom } from "jotai";
import {
  productsAtom,
  originalPriceRangeAtom,
  isFilterActiveAtom,
  filterAtom,
} from "@/store/FilterAtom";
import { collectionAtom } from "@/store/collectionAtoms";

export default function FilterButton() {
  const [products] = useAtom(productsAtom);
  const [originalRange, setOriginalRange] = useAtom(originalPriceRangeAtom);
  const [isFilterActive] = useAtom(isFilterActiveAtom);
  const [, setGlobalFilters] = useAtom(filterAtom);
  const [, setIsFilterActive] = useAtom(isFilterActiveAtom);
  const [collectionHandle] = useAtom(collectionAtom);

  const [open, setOpen] = useState(false);
  const initializedRef = useRef(false);

  // NEW: button ref
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    price: [0, 0],
    occasions: [],
    speciality: [],
  });

  const [tempFilters, setTempFilters] = useState<FilterState>(filters);
  const prevCollectionRef = useRef<string>("");

  // ESC key + restore focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus(); // 👈 restore focus
      }
    };

    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Focus modal when open
  useEffect(() => {
    if (open) {
      // small delay to ensure modal is rendered
      setTimeout(() => {
        const modal = document.querySelector(
          '[data-modal="filter"]'
        ) as HTMLElement;
        modal?.focus();
      }, 0);
    }
  }, [open]);

  // Reset on collection change
  useEffect(() => {
    if (!collectionHandle) return;

    if (prevCollectionRef.current !== collectionHandle) {
      prevCollectionRef.current = collectionHandle;
      initializedRef.current = false;

      const resetState: FilterState = {
        price: [0, 0],
        occasions: [],
        speciality: [],
      };

      setOriginalRange([0, 0]);
      setFilters(resetState);
      setTempFilters(resetState);
      setGlobalFilters(resetState);
      setIsFilterActive(false);
    }
  }, [collectionHandle]);

  // Set price range
  useEffect(() => {
    if (initializedRef.current) return;
    if (!products || products.length === 0) return;

    const [min, max] = getDynamicPriceRange(products);
    if (min === 0 && max === 0) return;

    setOriginalRange([min, max]);
    setFilters((prev) => ({ ...prev, price: [min, max] }));
    setTempFilters((prev) => ({ ...prev, price: [min, max] }));
    initializedRef.current = true;
  }, [products]);

  // Sync temp filters
  useEffect(() => {
    if (open) {
      const [min, max] = originalRange;
      if (!isFilterActive) {
        setTempFilters(filters);
      } else {
        setTempFilters((prev) => ({
          ...prev,
          price:
            filters.price[0] === 0 && filters.price[1] === 0
              ? [min, max]
              : filters.price,
        }));
      }
    }
  }, [open]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef} // ✅ attach ref
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-3 text-[16px] leading-[132%] font-medium tracking-[8%] text-[#1E1E1E]"
      >
        Filter
        <img
          src={filterIcon.src}
          alt="Filter Icon"
          className="h-[13.33px]! w-[15.83px] md:h-6! md:w-6 lg:h-6! lg:w-6"
        />
      </button>

      {open && (
        <FilterModal
          open={open}
          onClose={() => {
            setOpen(false);
            buttonRef.current?.focus();
          }}
          value={tempFilters}
          onChange={setTempFilters}
          onApply={(val) => {
            setFilters(val);
          }}
        />
      )}
    </>
  );
}
