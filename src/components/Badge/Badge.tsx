import React from "react";
import clsx from "clsx";
import { BadgeProps, BadgeVariant } from "@/types/types";

const badgeVariants: Record<BadgeVariant, string> = {
  /* 1️⃣ Primary badge (SALE) */
  primary: `
    text-[13px]
    leading-[136%]
    tracking-[12%]
    font-[400]
    uppercase
    py-[2.93px]
    px-[7.13px]
    rounded-[4.75px]
    bg-[#FFD0B3]
    text-[#1E1E1E]
  `,

  /* 2️⃣ Items badge (12 Items) */
  items: `
    manageText
    text-[11.85px]
    leading-[1.2]
    tracking-[0.08em]
    capitalize
    py-[2.61px]
    px-[6.33px]
    rounded-[4.22px]
    bg-[#FFD0B3]
    text-[#751E00]
  `,

  /* 3️⃣ Discount badge (10% OFF ) */
  discount: `
    manageText
    text-[11.85px]
    leading-[1.2]
    tracking-[0.08em]
    capitalize
    py-[2.35px]
    px-[5.7px]
    rounded-[3.8px]
    bg-[#FFFFFF]
    text-[#AF431D]
  `,

  /* 4️⃣ Category badge (rounded capsule) */
  category: `
    text-[11.37px]
    leading-[1.2]
    tracking-[0.08em]
    uppercase
    py-[4.74px]
    px-[7.11px]
    rounded-[52.13px]
    bg-[#FFEBD3]
    text-[#1E1E1E]
  `,

  /* Custom override */
  custom: "",
};

const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "primary",
  className,
}) => {
  if (!label) return null;

  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center text-center font-normal md:text-[16px]",
        badgeVariants[variant],
        className
      )}
    >
      {label}
    </span>
  );
};

export default Badge;
