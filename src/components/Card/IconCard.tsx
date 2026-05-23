"use client";

import Link from "next/link";
import { IconCardProps } from "@/types/types";
import { getCollectionUrl } from "@/utils/menu.utils";

export default function IconCard({
  data,
  size = "medium",
  customSize,
  extraImageContainerClass = "",
  hasOutline = false,
  outlineColor = "#AF431D",
  borderWidth = "2",
  isActive = false,
  showUnderline = false,
  extraClass = "",
  extraTitleClass = "",
  disableNavigation = false,
  onClick,
}: IconCardProps) {
  if (!data || !data.label) {
    return (
      <div className="flex min-w-[150px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-6 text-center">
        <span className="text-sm font-medium text-gray-500">
          No Product available under this category
        </span>
      </div>
    );
  }

  const sizeClasses = {
    small: "w-11 h-11",
    medium: "w-17 h-17",
    large: "w-23 h-23",
  };

  const borderWidths = {
    "1": "border",
    "2": "border-2",
    "4": "border-4",
  };

  const handleInteraction = (e: React.MouseEvent) => {
    if (disableNavigation) {
      e.preventDefault();
    }

    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  const activeBorderStyle =
    hasOutline && isActive
      ? { borderColor: outlineColor }
      : { borderColor: "transparent" };

  // 4. UI STRUCTURE
  const CardContent = (
    <div
      className={`group flex flex-col items-center transition-all md:gap-[9.6px] lg:gap-[9.6px] ${extraClass}`}
      onClick={handleInteraction}
    >
      {/* Icon Circle */}
      <div
        style={activeBorderStyle}
        className={`${customSize || sizeClasses[size] || sizeClasses.medium} ${
          borderWidths[borderWidth] || "border-2"
        } relative mb-3 flex items-center justify-center overflow-hidden rounded-full transition-all md:mb-[8px] ${
          !hasOutline ? "border-none bg-[#FFF2E6]" : ""
        } ${extraImageContainerClass}`}
      >
        <img
          className="h-full w-full object-contain"
          src={data.imageUrl || "/images/fallback-img.jpg"}
          alt={data.label}
        />
      </div>

      <p
        style={
          isActive ? { color: outlineColor, borderColor: outlineColor } : {}
        }
        className={`relative text-center ${showUnderline ? "pb-4 uppercase" : ""} ${
          showUnderline && isActive
            ? "after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-20 after:-translate-x-1/2 after:bg-current after:content-[''] md:after:w-30"
            : ""
        } ${size === "small" ? "text-[12px]" : "text-[15px] tracking-[0.6px] md:text-[15px]"} ${!isActive ? "text-[#1E1E1E]" : ""} ${extraTitleClass} transition-colors`}
      >
        {data.label}
      </p>
    </div>
  );

  const href = getCollectionUrl(data?.link);

  if (!disableNavigation) {
    const isExternal = /^https?:\/\//i.test(href);

    return (
      <Link
        href={href}
        className="block no-underline"
        {...(isExternal ? { target: "_self", rel: "noopener noreferrer" } : {})}
      >
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}
