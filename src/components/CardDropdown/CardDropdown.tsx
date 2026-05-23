"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { SelectDropdownProps } from "@/types/types";

export default function SelectDropdown({
  options,
  value,
  onChange,
  placeholder = "Select Card",
  className = "",
}: SelectDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={clsx(
        "flex w-full flex-col overflow-hidden border px-3 py-2",
        open ? "rounded-t-md rounded-b-xl" : "rounded-md",
        value
          ? "border-[#D0622354] bg-[#FFF6EC]/33"
          : "border-[#797979] bg-white",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={clsx(
          `flex w-full cursor-pointer items-center justify-between text-left transition`,
          open
            ? "border-0 border-[#797979] pr-2 pb-2.75"
            : "rounded-b-xl rounded-bl-xl border-0 px-2",
          value ? "text-[#AF431D]" : "bg-white text-gray-500"
        )}
      >
        <span className="pl-1.75 text-[15px] leading-[128%] font-normal tracking-[4%] text-[#1E1E1E] md:text-[16px]">
          {value ? value.label : placeholder}
        </span>

        <ChevronDown
          className={clsx(
            "h-4 w-4 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <div
        className={clsx(
          "overflow-hidden pr-5 pl-1.75 transition-all duration-300",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => {
              onChange(option);
              setOpen(false);
            }}
            className={clsx(
              "w-full cursor-pointer border-t border-[#797979] py-3 text-left text-[15px] transition hover:bg-orange-50",
              value?.value === option.value
                ? "font-semibold text-[#AF431D]"
                : "text-[#AF431D]"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
