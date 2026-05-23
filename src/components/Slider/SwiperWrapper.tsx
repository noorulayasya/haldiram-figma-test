"use client";

import { SwiperWrapperProps } from "@/types/types";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel, FreeMode, Autoplay } from "swiper/modules";
import "swiper/css";

export default function SwiperWrapper({
  items,
  renderItem,
  scrollMode = "snap",
  slidesPerView = 1,
  spaceBetween = 16,
  prevEl,
  nextEl,
  swiperClass = "",
  wrapperClass = "",
  swiperSlideClasses = "",
  breakpoints,
  slidesOffsetBefore = 0,
  slidesOffsetAfter = 0,
  loop,
  autoplay,
  speed,
  onSwiper,
}: SwiperWrapperProps) {
  const isFreeMode = scrollMode === "free";

  return (
    <Swiper
      modules={[
        Navigation,
        Mousewheel,
        Autoplay,
        ...(isFreeMode ? [FreeMode] : []),
      ]}
      noSwiping={true}
      loop={loop}
      autoplay={autoplay}
      speed={speed}
      onSwiper={onSwiper}
      noSwipingClass="swiper-no-swiping"
      freeMode={
        isFreeMode
          ? {
              enabled: true,
              momentum: true,
              sticky: false,
            }
          : false
      }
      navigation={prevEl && nextEl ? { prevEl, nextEl } : false}
      onBeforeInit={(swiper: any) => {
        swiper.params.navigation.prevEl = prevEl;
        swiper.params.navigation.nextEl = nextEl;
      }}
      mousewheel={{
        forceToAxis: true,
        sensitivity: isFreeMode ? 0.5 : 1,
        releaseOnEdges: true,
      }}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      breakpoints={breakpoints}
      wrapperClass={wrapperClass}
      className={`${swiperClass}`}
      slidesOffsetBefore={slidesOffsetBefore}
      slidesOffsetAfter={slidesOffsetAfter}
    >
      {Array.isArray(items) &&
        items?.map((item, idx) => (
          <SwiperSlide
            className={`${swiperSlideClasses}`}
            key={`${item.handle}-${idx}`}
          >
            {renderItem(item, idx)}
          </SwiperSlide>
        ))}
    </Swiper>
  );
}
