"use client";

import { useState, useRef, useEffect } from "react";
import { CitySelectProps } from "@/types/types";
import { ChevronDown, X } from "lucide-react";

export default function CitySelect({
  selectedCity,
  cities,
  onChange,
  defaultText,
  selectCityLabel = "",
}: CitySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCities = cities.filter((city) =>
    `${city.name} ${city.state}`.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setHighlightIndex(-1);
  }, [search]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev < filteredCities.length - 1 ? prev + 1 : 0
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev > 0 ? prev - 1 : filteredCities.length - 1
      );
    }

    if (e.key === "Enter" && highlightIndex >= 0) {
      const city = filteredCities[highlightIndex];
      selectCity(`${city.name}, ${city.state}`);
    }

    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const selectCity = (city: string) => {
    onChange(city);
    setSearch("");
    setIsOpen(false);
  };

  const clearCity = () => {
    onChange("");
    setSearch("");
    setHighlightIndex(-1);
  };

  return (
    <div className="mt-8 flex flex-col gap-3.5 md:mt-9 md:pb-2">
      {selectCityLabel && (
        <span className="hidden text-[15px] leading-[128%] tracking-[4%] text-[#1E1E1E] md:inline-block">
          {selectCityLabel}
        </span>
      )}

      <div className="relative w-full" ref={dropdownRef}>
        {/* Button */}
        <div
          role="button"
          tabIndex={0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
          className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#797979] focus:outline-none md:border-none md:bg-[#F8F8F8]"
        >
          <span className="flex items-center gap-2 text-left">
            {selectedCity ? (
              <>
                <span>{selectedCity}</span>

                {/* Clear button (now valid) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearCity();
                  }}
                  className="text-gray-400 hover:text-black"
                >
                  <X size={14} />
                </button>
              </>
            ) : (
              <>
                <span className="hidden text-[16px] text-[#1E1E1E] md:inline">
                  {defaultText || "All"}
                </span>
                <span className="inline text-[15px] text-[#797979] md:hidden">
                  Select Your City Of Choice
                </span>
              </>
            )}
          </span>

          <ChevronDown
            size={18}
            className="absolute right-2 z-[999999] text-black"
          />
        </div>

        {/* Dropdown */}
        {isOpen && (
          <div
            role="listbox"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="absolute top-0 z-30 w-full rounded-lg border border-gray-300 bg-white shadow-lg"
          >
            {/* Search */}
            <div className="px-4 py-2">
              <input
                type="text"
                placeholder="Type City Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none"
                autoFocus
              />
            </div>

            {/* List / Empty */}
            <div className="custom-scrollbar max-h-20 min-h-[220px] overflow-y-auto">
              <ul>
                {filteredCities.map((city, index) => {
                  const fullName = `${city.name}, ${city.state}`;
                  const isHighlighted = highlightIndex === index;

                  return (
                    <li
                      key={fullName}
                      role="option"
                      aria-selected={selectedCity === fullName}
                      onClick={() => selectCity(fullName)}
                      onMouseEnter={() => setHighlightIndex(index)}
                      className={`flex cursor-pointer items-center justify-between border-b border-gray-300 px-4 py-3 text-sm last:border-none ${
                        isHighlighted ? "bg-gray-100" : "hover:bg-gray-50"
                      }`}
                    >
                      <span className="text-[16px] font-medium">
                        {fullName}
                      </span>

                      <span className="text-xs text-[#797979]">
                        {city.storeCount}+ Stores
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
