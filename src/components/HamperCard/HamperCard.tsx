"use client";

import { FeatureCardData } from "@/types/types";
import Link from "next/link";

interface FeatureCardProps {
  data: FeatureCardData;
  isMainCard?: boolean;
  headingClasses?: string;
  imageClasses?: string;
  contentClasses?: string;
  TitleClass?: string;
}

export default function FeatureCard({
  data,
  isMainCard,
  headingClasses = "",
  imageClasses = "",
  contentClasses = "",
  TitleClass = "",
}: FeatureCardProps) {
  const CardContent = (
    <div
      className={`h-full overflow-hidden rounded-xl border-[1.1] bg-white transition hover:shadow-md ${
        isMainCard ? "border-[#F0CDB9]" : "border-[#D0622354]"
      } ${contentClasses}`}
    >
      {/* Image */}
      <div
        className={`relative ${isMainCard ? "aspect-4/3" : "aspect-square"} ${imageClasses}`}
      >
        <img
          src={data?.image || "/images/fallback-img.jpg"}
          alt={data?.title}
          className="h-full w-full object-cover"
        />

        {data.badge && (
          <div className="absolute top-0 rounded-br-md bg-[#FFEBD3] px-4 py-2 md:px-4.5 md:py-3 lg:px-6.5 lg:py-3.5">
            <span className="text-[10px] leading-[120%] font-medium tracking-[0.16em] text-[#1E1E1E] uppercase md:text-[15px]">
              {data.badge}
            </span>
          </div>
        )}
      </div>

      {/* Text */}
      <div
        className={`flex flex-col justify-center gap-[4px] p-3 text-center md:gap-0 ${TitleClass} ${
          isMainCard ? "min-h-25" : "min-h-17"
        }`}
      >
        <h3
          className={`${data.subTitle && ""} text-center leading-[126%] font-normal tracking-[0.64px] text-[#751E00] capitalize md:tracking-[0.48px] ${headingClasses}`}
        >
          {data.title}
        </h3>

        {data.subTitle && (
          <p className="text-center text-[14px] leading-[118%] tracking-[0.56px] text-[#1E1E1E] capitalize md:text-[16px] md:tracking-[0.64px]">
            {data.subTitle}
          </p>
        )}
      </div>
    </div>
  );

  return data.link ? (
    <Link
      href={data.link}
      className={`block h-full ${isMainCard ? "col-span-2" : ""}`}
    >
      {CardContent}
    </Link>
  ) : (
    CardContent
  );
}
