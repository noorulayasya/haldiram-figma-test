"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/Heading/Heading";

import type { Swiper as SwiperType } from "swiper";
import SwiperWrapper from "../Slider/SwiperWrapper";

const mobileView = "/video/Mobile-view.mp4";
const mobileImageView = "/video/Mobile-view.png";

type Props = {
  title: string;
  description?: string;
  buttonTitle: string;
  image: string;
  video?: string;
  buttonLink?: string;
  addBtnColor?: string;
  variant?: "default" | "small";
  extraClasses?: string;
  mediaType?: "Video" | "MediaImage";
  titleClass?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  containerClass?: string;
  data?: any[];
  mobileImage: string;
  mobileVideo: string;
  mobileMediaType: string;
  contenWidth: string;
};

// const isGifFile = (src: string) => /\.gif$/i.test(src);

const isGifFile = (src?: string) => {
  if (!src) return false;
  return src.split("?")[0].split("#")[0].toLowerCase().endsWith(".gif");
};

export default function HeroTeaser({
  title,
  description,
  buttonTitle,
  image,
  buttonLink,
  addBtnColor = "bg-[#AF431D] text-white",
  variant = "default",
  extraClasses = "",
  mediaType,
  video,
  titleClass = "",
  level,
  containerClass,
  data,
  mobileImage,
  mobileVideo,
  mobileMediaType,
  contenWidth,
}: Props) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const isSlider = data && data.length > 1;

  const slides = isSlider
    ? data
    : [
        {
          title,
          description,
          buttonTitle,
          image,
          buttonLink,
          mediaType,
          mobileMediaType,
          video,
          mobileImage,
          mobileVideo,
        },
      ];

  return (
    <section className="hero-swiper-wrapper relative w-full overflow-hidden">
      {isSlider ? (
        <>
          <SwiperWrapper
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            speed={1000}
            onSwiper={(swiper: any) => setSwiperInstance(swiper)}
            spaceBetween={0}
            items={slides}
            renderItem={(item, index) => {
              const desktop = item.desktopMedia;
              const mobile = item.mobileMedia;

              return (
                <div className="relative mr-0 h-[380px] w-full md:h-[520px]">
                  {/* MEDIA */}
                  {item.type === "Video" ? (
                    <>
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="hidden h-full w-full object-cover lg:block"
                        preload="none"
                      >
                        <source
                          src={desktop?.video || video}
                          type="video/mp4"
                        />
                      </video>
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="block h-full w-full object-cover lg:hidden"
                        preload="none"
                      >
                        <source
                          src={mobile?.video || mobileVideo}
                          type="video/mp4"
                        />
                      </video>
                    </>
                  ) : (
                    <>
                      <Image
                        src={
                          desktop?.image || image || "/images/fallback-img.jpg"
                        }
                        alt={item.title || title || "hero image"}
                        fill
                        priority
                        unoptimized={isGifFile(item.image || image)}
                        className="hidden object-cover lg:block"
                      />
                      <Image
                        src={mobile?.image || mobileImage}
                        alt={item.title || title || "hero image"}
                        fill
                        priority
                        unoptimized={isGifFile(item.image || image)}
                        className="block object-cover lg:hidden"
                      />
                    </>
                  )}

                  <div className="absolute inset-0 bg-black/35" />

                  {/* CONTENT */}
                  <div
                    className={`absolute inset-0 flex items-center px-4 md:px-7.5 xl:px-28 ${
                      item.description
                        ? "justify-center md:justify-start"
                        : "justify-center"
                    }`}
                  >
                    <div
                      className={`flex flex-col items-center text-center text-white ${
                        item.description
                          ? "gap-[18px] md:items-start md:gap-[36px] md:text-left"
                          : "gap-4.5 md:gap-7.5"
                      }`}
                    >
                      {item.title && (
                        <Heading
                          level={level || 1}
                          className={`leading-tight tracking-[0.6px] md:tracking-[0.48px] ${titleClass}`}
                        >
                          {item.title}
                        </Heading>
                      )}

                      {item.description && (
                        <p className="mb-5.5 text-[15px] md:mb-3.5 md:text-[18px] md:tracking-[1.44px]">
                          {item.description}
                        </p>
                      )}

                      {item.buttonLink ? (
                        <Link
                          href={item.buttonLink}
                          className={`${addBtnColor} flex items-center justify-center ${
                            variant === "default" ? "rounded-lg" : "rounded-sm"
                          } px-[18px] py-[9px] text-[14px] font-medium uppercase transition-all active:scale-95 md:px-[28px] md:py-[14px] md:text-[20px]`}
                        >
                          {item.buttonText}
                        </Link>
                      ) : (
                        <button
                          className={`${addBtnColor} flex items-center justify-center ${
                            variant === "default" ? "rounded-xl" : "rounded-sm"
                          } px-6 py-3 text-[16px] font-medium uppercase transition-all active:scale-95`}
                          aria-label={item.buttonText}
                        >
                          {item.buttonText}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            }}
          />

          {/* Custom Navigation Arrows */}
          <button
            onClick={() => swiperInstance?.slidePrev()}
            className="absolute top-1/2 left-4 z-5 -translate-y-1/2 cursor-pointer text-white drop-shadow-[-4px_0_6px_rgba(0,0,0,0.5)] transition-opacity hover:opacity-70 md:left-8"
            aria-label="Previous slide"
          >
            <svg
              className="h-6 w-6 md:h-20 md:w-20"
              // width="24"
              // height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => swiperInstance?.slideNext()}
            className="absolute top-1/2 right-4 z-5 -translate-y-1/2 cursor-pointer text-white drop-shadow-[4px_0_6px_rgba(0,0,0,0.5)] transition-opacity hover:opacity-70 md:right-8"
            aria-label="Next slide"
          >
            <svg
              className="h-6 w-6 md:h-20 md:w-20"
              // width="24"
              // height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </>
      ) : (
        /* Single Item Render */
        <div className="relative w-full">
          <div className="relative h-[380px] w-full overflow-hidden md:h-[520px]">
            {/* 1. DESKTOP RENDERER (Hidden on mobile, visible on LG+) */}
            <div className="hidden h-full w-full lg:block">
              {mediaType?.toLowerCase() === "video" ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                >
                  <source src={video} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={image || "/images/fallback-img.jpg"}
                  alt={title || "hero image"}
                  fill
                  priority
                  unoptimized={isGifFile(image)}
                  className="object-cover"
                />
              )}
            </div>

            {/* 2. MOBILE RENDERER (Visible on mobile, hidden on LG+) */}
            <div className="block h-full w-full lg:hidden">
              {mobileMediaType?.toLowerCase() === "video" ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                >
                  <source src={mobileVideo} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={mobileImage || "/images/fallback-img.jpg"}
                  alt={title}
                  fill
                  priority
                  unoptimized={isGifFile(mobileImage)}
                  className="object-cover"
                />
              )}
            </div>

            {/* 3. OVERLAY */}
            <div className="pointer-events-none absolute inset-0 bg-black/35" />
          </div>
          <div
            className={`max-width-container absolute inset-0 flex items-center px-4 md:px-7.5 xl:px-28 ${description ? "justify-center md:justify-start" : "justify-center"}`}
          >
            <div
              className={`md:px-auto flex flex-col items-center text-center text-white ${description ? "gap-[18px] md:items-start md:gap-[36px] md:text-left" : "gap-4.5 md:gap-7.5"} ${contenWidth}`}
            >
              <Heading
                level={level || 1}
                className={`leading-tight tracking-[0.6px] md:tracking-[0.48px] ${titleClass}`}
              >
                {title}
              </Heading>
              {description && (
                <p
                  className={`mb-5.5 text-[15px] md:mb-3.5 md:text-[18px] md:tracking-[1.44px] ${containerClass}`}
                >
                  {description}
                </p>
              )}
              {buttonLink ? (
                <Link
                  href={buttonLink}
                  className={`${addBtnColor} flex items-center justify-center ${variant === "default" ? "rounded-lg" : "rounded-sm"} px-[18px] py-[9px] text-[14px] font-medium tracking-[4%] uppercase transition-all active:scale-95 md:px-[28px] md:py-[14px] md:text-[20px] ${extraClasses}`}
                >
                  {buttonTitle}
                </Link>
              ) : (
                <button
                  aria-label={buttonTitle}
                  className={`${addBtnColor} flex cursor-pointer items-center justify-center ${variant === "default" ? "rounded-xl" : "rounded-sm"} px-6 py-3 text-[16px] font-medium tracking-[4%] uppercase transition-all active:scale-95 ${extraClasses}`}
                >
                  {buttonTitle}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
