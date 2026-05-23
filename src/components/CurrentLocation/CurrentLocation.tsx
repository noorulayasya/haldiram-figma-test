"use client";

import { LocationHeaderProps } from "@/types/types";
import { MapPin } from "lucide-react";

export default function CurrentLocation({
  totalLocations,
  onUseCurrentLocation,
  text,
  locationsFoundText = "Locations Found",
  locationIconAlt,
}: LocationHeaderProps) {
  return (
    <div className="flex items-center justify-between pt-2 pb-4">
      <button
        onClick={onUseCurrentLocation}
        aria-label="Use my current location"
        className="flex cursor-pointer items-center gap-0.5 rounded text-sm font-medium underline decoration-[1.5px] underline-offset-4 focus:ring-2 focus:ring-black focus:outline-none max-md:px-2 md:order-2 md:text-[18px]"
      >
        <div className="h-4.5 w-4.5 shrink-0 md:hidden">
          <img
            className="h-full w-full object-contain"
            src={
              locationIconAlt?.url
                ? locationIconAlt?.url
                : "/Assets/Use_my_location_icon.svg"
            }
            alt={locationIconAlt?.altText ? locationIconAlt?.altText : "icon"}
          />
        </div>
        {text || "Use my current location"}
        <div className="hidden h-4.5 w-4.5 shrink-0 md:block">
          <img
            className="h-full w-full object-contain"
            src={
              locationIconAlt?.url
                ? locationIconAlt?.url
                : "/Assets/Use_my_location_icon.svg"
            }
            alt={locationIconAlt?.altText ? locationIconAlt?.altText : "icon"}
          />
        </div>
      </button>

      <span aria-live="polite" className="text-sm text-[#1E1E1E]">
        {totalLocations} {locationsFoundText}
      </span>
    </div>
  );
}
