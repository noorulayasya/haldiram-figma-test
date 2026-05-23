"use client";

import { useState, useRef, useEffect } from "react";
import { selectedPoojaThaliAtom } from "@/store/poojaThaliAtom";
import { useAtom } from "jotai";

type Props = {
  options?: any[];
  heading?: string;
  placeholder?: string;
  productId?: string;
};

const PoojaThaliDropdown = ({
  options = [],
  heading = "",
  placeholder = "",
  productId = "",
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useAtom(selectedPoojaThaliAtom);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setSelectedOption(null);
  }, [productId]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Escape") setIsOpen(false);
  };

  const handleSelect = (option) => {
    setSelectedOption(option || null);
    setIsOpen(false);
  };

  return (
    <div className="w-full md:my-2" ref={dropdownRef} onKeyDown={handleKeyDown}>
      <label
        id="thali-label"
        className="mb-2 block text-[12px] leading-[100%] font-medium tracking-[0.064em] text-[#1E1E1E] md:text-[20px]"
      >
        {heading}
      </label>

      <div className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby="thali-label"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex w-full cursor-pointer border-[1.2px] px-5 pt-2 text-left outline-none ${
            selectedOption && !isOpen
              ? "border-[#D0622354] bg-[#FFF6EC]"
              : "border-[#797979] bg-white"
          } ${
            isOpen
              ? "rounded-t-lg border-b-0 pb-0"
              : "items-center justify-between rounded-lg pb-2"
          }`}
        >
          <div
            className={`flex w-full items-center justify-between ${isOpen && "border-b border-[#000000]/10 pb-3"}`}
          >
            <span
              className={`text-[15px] leading-[1.28] md:text-[16px] ${selectedOption ? "text-[#AF431D]" : "text-[#1E1E1E]"}`}
            >
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </div>
          <span
            className={`h-3 w-3 shrink-0 md:h-3.5 md:w-3.5 ${isOpen && "mt-1.5"}`}
          >
            <img
              src="/Assets/Down_Arrow.svg"
              className={`object-contain transition-transform duration-400 ${isOpen ? "rotate-180" : ""}`}
            />
          </span>
        </button>

        <ul
          role="listbox"
          aria-labelledby="thali-label"
          className={`relative z-50 h-full w-full overflow-hidden rounded-b-lg bg-white pr-8.5 pl-5 ${isOpen ? "max-h-fit border border-t-0 border-[#797979]" : "max-h-0"}`}
        >
          <li
            role="option"
            onClick={() => handleSelect(null)}
            className="cursor-pointer border-b border-[#000000]/10 py-3 text-[15px] leading-[1.28] tracking-[0.04em] text-[#A0522D] outline-none hover:bg-orange-50 focus:bg-orange-50 md:text-[16px]"
          >
            {placeholder}
          </li>
          {options?.map((option, index) => (
            <li
              key={index}
              role="option"
              aria-selected={selectedOption?.value === option.value}
              onClick={() => handleSelect(option)}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleSelect(option)}
              className={`cursor-pointer py-3 text-[#A0522D] outline-none hover:bg-orange-50 focus:bg-orange-50 ${index !== options.length - 1 ? "border-b border-[#000000]/10" : "pb-5"}`}
            >
              <div className="border-b border-gray-100 pb-3 text-[15px] leading-[1.28] tracking-[0.04em] last:border-none last:pb-0 md:text-[16px]">
                {option.label}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 border-b border-gray-200 md:mt-8"></div>
    </div>
  );
};

export default PoojaThaliDropdown;
