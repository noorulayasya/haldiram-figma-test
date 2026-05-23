"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { BANNER_DATA } from "@/data/constants";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import "swiper/css";

export default function Banner({ className }: { className: string }) {
  const isMultiple = BANNER_DATA.length > 1;

  return (
    <div className="flex w-full justify-center">
      <Swiper
        modules={isMultiple ? [Autoplay] : []}
        slidesPerView={1}
        spaceBetween={0}
        autoplay={
          isMultiple
            ? {
                delay: 3000,
                disableOnInteraction: false,
              }
            : false
        }
        loop={isMultiple}
        speed={700}
        className="w-full"
      >
        {BANNER_DATA.map((item, index) => (
          <SwiperSlide key={index} className="w-full">
            <div className="w-full">
              <div className="relative grid aspect-square w-full grid-cols-12 overflow-hidden sm:aspect-[14/5] md:aspect-[14/6]">
                {/* Background Image */}
                <img
                  src={item?.backgroundImage || "/images/fallback-img.jpg"}
                  alt={item.text}
                  className="col-start-1 col-end-13 row-start-1 h-full w-full object-cover"
                />

                <div className="col-start-1 col-end-13 row-start-1 h-full w-full bg-gradient-to-r from-black/50 to-black/50" />

                {/* Content Overlay */}
                <div
                  className={`z-10 col-start-2 col-end-12 row-start-1 flex flex-col items-center justify-center gap-6 text-center sm:col-start-2 sm:col-end-9 sm:items-start sm:text-start ${className}`}
                >
                  {item.text && (
                    <h2 className="font-[Playfair_Display] text-[25px] leading-[112%] font-normal tracking-[2%] text-white md:text-[40px] lg:text-[60px]">
                      {item.text}
                    </h2>
                  )}

                  {item.button?.label && (
                    <Link href={item.button.link}>
                      <button
                        className="w-fit cursor-pointer bg-[#AF431D] px-6 py-3 text-[14px] font-medium text-white transition-transform active:scale-95 lg:text-[25px]"
                        style={{ borderRadius: "6.05px" }}
                      >
                        {item.button.label}
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
