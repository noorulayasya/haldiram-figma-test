"use client";

import FilterButton from "@/components/Filter/FilterButton";
import SortByControl from "@/components/SortBy/SortByButton";

export default function FilterSortBar({ onSortChange }: Props) {
  return (
    <div className="flex w-full justify-between md:px-2.75 lg:px-0">
      <FilterButton />
      <SortByControl onSortChange={onSortChange} />
    </div>
  );
}
