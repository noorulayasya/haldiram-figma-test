"use client";

import { SortValue } from "@/types/types";

type SortOption = { label: string; value: string };

type Props = {
  open: boolean;
  value: SortValue;
  options: SortOption[];
  onChange: (value: SortValue) => void;
  onClose: () => void;
};

export default function Dropdown({
  open,
  value,
  options,
  onChange,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    // <>
    //   {/* click outside */}
    //   <div className="fixed inset-0 z-40" onClick={onClose} />

    //   <div
    //     role="listbox"
    //     className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-gray-200 bg-white py-1 shadow-md"
    //   >
    //     {options.map((option) => {
    //       const selected = value === option.value;

    //       return (
    //         <button
    //           key={option.value}
    //           role="option"
    //           aria-selected={selected}
    //           onClick={() => onChange(selected ? "" : option.value)}
    //           className={`w-full px-5 py-3 text-left text-[15px] font-medium transition-colors hover:bg-[#FFF6EC] hover:text-[#AF431D] ${
    //             selected
    //               ? "bg-[#FFF6EC] text-[#AF431D]"
    //               : "text-[#1E1E1E]"
    //           }`}
    //         >
    //           {option.label}
    //         </button>
    //       );
    //     })}
    //   </div>
    // </>
    <>
      {/* click outside */}
      <div className="fixed inset-0 z-10" onClick={onClose} />

      <div
        role="listbox"
        className="absolute top-9 right-0 z-20 w-full rounded-xl rounded-t-none border border-t-0 border-[#0000001A] bg-white py-2"
      >
        {options.map((option) => {
          const selected = value === option.value;

          return (
            <button
              key={option.value}
              role="option"
              aria-selected={selected}
              onClick={() => onChange(selected ? "" : option.value)}
              className={`w-full cursor-pointer px-5 py-3 text-left text-[16px] font-medium transition-colors ${
                selected ? "text-[#1E1E1E]" : ""
              } hover:bg-gray-100`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
