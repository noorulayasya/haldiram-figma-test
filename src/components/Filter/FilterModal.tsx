"use client";

import { useAtom } from "jotai";
import { FilterState } from "@/types/types";
import {
  filterAtom,
  productsAtom,
  originalPriceRangeAtom,
  isFilterActiveAtom,
  sortAtom,
} from "@/store/FilterAtom";
import { collectionAtom } from "@/store/collectionAtoms";
import { filterOptionsAtom } from "@/store/filterOptionsAtoms";
import { applyFiltersAndSort } from "@/utils/applyFiltersAndSort";
import RangeSlider from "./RangeSlider";

type Props = {
  open: boolean;
  onClose: () => void;
  value: FilterState;
  onChange: (val: FilterState) => void;
  onApply: (val: FilterState) => void;
};

export default function FilterModal({
  open,
  onClose,
  value,
  onChange,
  onApply,
}: Props) {
  const [, setGlobalFilters] = useAtom(filterAtom);
  const [, setProducts] = useAtom(productsAtom);
  const [originalRange] = useAtom(originalPriceRangeAtom);
  const [, setIsFilterActive] = useAtom(isFilterActiveAtom);
  const [currentSortValue] = useAtom(sortAtom);
  const [collectionHandle] = useAtom(collectionAtom);
  const [filterOptions] = useAtom(filterOptionsAtom);

  const [min, max] = originalRange;

  const hasInitialProducts = min > 0 || max > 0;

  const isPriceRangeReady = hasInitialProducts;

  const occasionFilter = filterOptions.find((f) => f.label === "Occasion");

  const specialityFilter = filterOptions.find(
    (f) => f.label === "Select Speciality"
  );

  const formatPrice = (v: number) => v.toLocaleString("en-IN");

  const defaultFilterState: FilterState = {
    price: [min, max],
    occasions: [],
    speciality: [],
  };

  const toggleArrayValue = (key: "occasions" | "speciality", item: string) => {
    const arr = value[key];

    onChange({
      ...value,
      [key]: arr.includes(item)
        ? arr.filter((i) => i !== item)
        : [...arr, item],
    });
  };

  const Checkbox = ({
    checked,
    label,
    onChange,
  }: {
    checked: boolean;
    label: string;
    onChange: () => void;
  }) => (
    <label
      className={`flex cursor-pointer items-center gap-3 text-lg leading-[120%] font-medium ${
        checked ? "text-[#AF431D]" : "text-[#1E1E1E]"
      }`}
    >
      <span className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer h-4 w-4 appearance-none border checked:border-[#D06223]/33 checked:bg-[#FFF6EC]"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-bold text-[#D06223] opacity-0 peer-checked:opacity-100">
          ✓
        </span>
      </span>
      {label}
    </label>
  );

  const handleApply = async () => {
    try {
      const productList = await applyFiltersAndSort({
        collectionHandle,
        filterState: value,
        sortValue: currentSortValue,
        filterOptions,
      });

      setIsFilterActive(true);
      setProducts(productList);
      setGlobalFilters(value);
      onApply(value);
      onClose();
    } catch (error) {
      console.error("Filter apply error:", error);
    }
  };

  const handleClear = async () => {
    try {
      const clearedState = defaultFilterState;

      const productList = await applyFiltersAndSort({
        collectionHandle,
        filterState: clearedState,
        sortValue: currentSortValue,
        filterOptions,
      });

      onChange(clearedState);
      setGlobalFilters(clearedState);
      setIsFilterActive(false);
      setProducts(productList);
      onApply(clearedState);
    } catch (error) {
      console.error("Filter clear error:", error);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end transition-all duration-500 ${
        open ? "bg-black/40" : "pointer-events-none bg-black/0"
      }`}
      onClick={onClose}
    >
      <div
        className={`no-scrollbar transition-transform duration-400 ease-in-out ${
          open
            ? "translate-y-0 lg:translate-x-0"
            : "translate-y-full lg:-translate-x-full"
        } flex min-h-[90%] w-full flex-col gap-7 overflow-y-auto rounded-t-2xl bg-white px-8 py-11 lg:h-full lg:w-[30%] lg:rounded-none`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-normal text-[#AF431D]">Filter</h2>

          <button
            onClick={handleClear}
            className="cursor-pointer text-sm font-medium text-[#AF431D] underline underline-offset-2 hover:opacity-70"
          >
            Reset All
          </button>
        </div>

        {/* Price */}
        <div className="mb-2 flex flex-col gap-4">
          <h3 className="text-[18px] font-bold text-black">Price</h3>

          <RangeSlider
            min={isPriceRangeReady ? min : 0}
            max={isPriceRangeReady ? max : 0}
            step={1}
            value={isPriceRangeReady ? value.price : [0, 0]}
            onChange={(v) =>
              isPriceRangeReady && onChange({ ...value, price: v })
            }
          />

          <div className="mt-2 flex justify-between text-lg font-medium">
            <span>₹{formatPrice(value.price[0] || 0)}</span>
            <span>₹{formatPrice(value.price[1] || 0)}</span>
          </div>
        </div>

        {/* Occasion */}
        {occasionFilter && (
          <div className="mb-2 flex flex-col gap-5">
            <h3 className="text-[18px] font-bold text-black">Occasion</h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {occasionFilter.values.map((o: any) => (
                <Checkbox
                  key={o.label}
                  label={o.label}
                  checked={value.occasions.includes(o.label)}
                  onChange={() => toggleArrayValue("occasions", o.label)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Speciality */}
        {specialityFilter && (
          <div className="mb-5 flex flex-col gap-5">
            <h3 className="text-[18px] font-bold text-black">
              Select Speciality
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {specialityFilter.values.map((s: any) => (
                <Checkbox
                  key={s.label}
                  label={s.label}
                  checked={value.speciality.includes(s.label)}
                  onChange={() => toggleArrayValue("speciality", s.label)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Apply Button */}
        <button
          onClick={handleApply}
          disabled={!hasInitialProducts}
          className="w-full cursor-pointer rounded-xl bg-[#AF431D] px-7 py-4 text-[16px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          APPLY FILTER
        </button>
      </div>
    </div>
  );
}
