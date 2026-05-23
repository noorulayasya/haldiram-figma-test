"use client";

import Image from "next/image";
import Button from "../Button/Button";
import { ErrorPageData } from "@/types/types";

export default function ErrorPage({
  heading,
  description,
  ctaLabel,
  ctaUrl,
  icon,
  pageType,
}: ErrorPageData & { pageType?: string }) {
  const buttonPadding =
    pageType === "payment_failed"
      ? "px-[81.5px] md:px-[99px] lg:px-[99px] rounded-[12px]! md:rounded-lg! lg:rounded-lg!"
      : "px-[34px] md:px-[54.5px] lg:px-[54.5px]";
  return (
    <div className="flex min-h-[calc(100vh-40vh)] items-center justify-center bg-[#FFF1E6]">
      <div className="flex flex-col items-center gap-6 px-10.5 text-center md:gap-10 md:px-12 lg:max-w-[758px] lg:gap-10 lg:px-0">
        <div className="flex justify-center">
          <Image src={icon} alt="Error Icon" width={72} height={72} />
        </div>

        <h1 className="text-[26px]! leading-[110%] tracking-[1%] text-[#330806] md:text-[48px]!">
          {heading}
        </h1>

        <p className="text-[15px]! leading-[132%] tracking-[8%] text-[#797979] md:text-[18px]! md:text-[#1E1E1E] lg:text-[#1E1E1E]">
          {description}
        </p>

        <Button
          href={ctaUrl}
          variant="primary"
          className={`${buttonPadding} rounded-lg py-3.5 text-[16px]! leading-[120%] font-medium tracking-[4%] uppercase md:text-[20px]! md:font-normal lg:text-[20px]!`}
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
