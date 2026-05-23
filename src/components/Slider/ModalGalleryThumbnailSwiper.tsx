"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, Pagination } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/pagination";
import Image from "next/image";
import LeftSwiperArrow from "../../../public/Assets/Left_swiper_arrow.svg";
import RightSwiperArrow from "../../../public/Assets/Right_swiper_arrow.svg";
import SharingIcon from "@/components/SharingIcon/SharingIcon";

interface MediaItem {
  type: "image" | "video";
  url: string;
  thumbnail?: string;
  alt?: string;
}

interface ImageRendererProps {
  url?: string;
  heading?: string;
  text?: string;
  isThumbnail?: boolean;
  isModal?: boolean;
  onOpenModal?: () => void;
}

const IconRenderer: React.FC<ImageRendererProps> = ({
  url,
  heading,
  text,
  isThumbnail = false,
  isModal = false,
  onOpenModal,
}) => {
  return (
    <div className="absolute top-2 right-15 z-2 h-full">
      {!isThumbnail && !isModal && (
        <>
          <div className="flex h-full flex-col justify-between pb-4 md:hidden">
            {/* <div className="mb-2">
                <img src="/Assets/wishlist.png" alt="top-icon" />
              </div> */}
            <SharingIcon />
            <div className="flex rounded-xl border-2 border-[#AF431D] bg-white p-2.5">
              <button
                className="flex h-6 w-6 cursor-pointer"
                onClick={onOpenModal}
              >
                <img
                  className="h-full w-full object-contain"
                  src="/Assets/icon_expand.svg"
                  alt="expand-icon"
                />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const ImageRenderer: React.FC<ImageRendererProps> = ({
  url,
  heading,
  text,
  isThumbnail = false,
  isModal = false,
  onOpenModal,
}) => {
  return (
    <div className="relative h-full w-full">
      <img src={url} alt="Media" className="h-auto w-full object-fill bg-red-200" />
      {!isThumbnail && !isModal && (
        <>
          <div className="absolute top-2 right-2 flex h-full flex-col items-end justify-between md:hidden">
            <div className="flex flex-col items-end gap-2">
              {/* <div className="">
                <img src="/Assets/wishlist.png" alt="top-icon" />
              </div> */}
              <SharingIcon />
            </div>

            {/* Bottom Icon */}
            <div className="mb-4" onClick={onOpenModal}>
              <img src="/Assets/modal.png" alt="bottom-icon" />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

interface VideoRendererProps {
  url: string;
  thumbnail?: string;
  isThumbnail?: boolean;
  alt?: string;
}

const VideoRenderer: React.FC<VideoRendererProps> = ({
  url,
  thumbnail,
  isThumbnail = false,
  alt,
}) => {
  if (isThumbnail) {
    return (
      <div className="relative h-full w-full">
        <img
          src={thumbnail || url}
          alt={alt || "Video"}
          className="h-full w-full object-contain"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-opacity-50 rounded-full bg-white p-2">
            <svg
              className="h-6 w-6 text-black"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M5 4v12l10-6L5 4z" />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  return (
    <video
      src={url}
      autoPlay
      muted
      loop
      playsInline
      controls={true}
      preload="auto"
      controlsList="nodownload"
      className="video-player h-full w-full object-contain"
    />
  );
};

interface MediaModalProps {
  media: MediaItem[];
  activeIndex: number;
  onClose: () => void;
  onSlideChange: (swiper: SwiperClass) => void;
  onOutsideClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}

const MediaModal: React.FC<MediaModalProps> = ({
  media,
  activeIndex,
  onClose,
  onSlideChange,
  onOutsideClick,
}) => {
  const [isBeginning, setIsBeginning] = useState(activeIndex === 0);
  const [isEnd, setIsEnd] = useState(activeIndex === media.length - 1);

  return (
    <div
      className="fixed inset-0 z-101 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onOutsideClick}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-102 cursor-pointer text-3xl text-white"
      >
        &times;
      </button>

      <div
        className="flex w-full max-w-4xl flex-col items-center px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Swiper
          initialSlide={activeIndex}
          spaceBetween={20}
          modules={[Navigation, Pagination]}
          navigation={{
            prevEl: ".swiper-prev-modal",
            nextEl: ".swiper-next-modal",
            disabledClass: "opacity-20 cursor-not-allowed",
          }}
          pagination={{
            el: ".swiper-pagination-modal",
            clickable: true,
            type: "bullets",
          }}
          onSwiper={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);

            setTimeout(() => {
              if (swiper && !swiper.destroyed) {
                if (swiper.navigation) {
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              }
            }, 50);
          }}
          onSlideChange={(swiper) => {
            onSlideChange(swiper);
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          className="w-full rounded-t-lg"
        >
          {media.map((item, index) => (
            <SwiperSlide
              key={index}
              className="flex items-center justify-center bg-black"
            >
              <div className="relative flex aspect-square max-h-[70vh] w-full items-center justify-center">
                {item.type === "image" ? (
                  <img
                    src={item.url}
                    alt="Modal"
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <VideoRenderer url={item.url} isThumbnail={false} />
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {media.length > 1 && (
          <div className="flex w-full items-center justify-between rounded-b-lg bg-white px-8 py-4">
            <button
              className={`swiper-prev-modal cursor-pointer text-3xl font-light text-[#AF431D] transition-opacity ${
                isBeginning ? "pointer-events-none invisible" : "opacity-100"
              }`}
            >
              &#10094;
            </button>

            <div className="swiper-pagination-modal static! w-auto!"></div>

            <button
              className={`swiper-next-modal cursor-pointer text-3xl font-light text-[#AF431D] transition-opacity ${
                isEnd ? "pointer-events-none invisible" : "opacity-100"
              }`}
            >
              &#10095;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface MediaGalleryProps {
  heading: string;
  media: MediaItem[];
  className?: string;
}

const MediaGalleryThumbnailSwiper: React.FC<MediaGalleryProps> = ({
  heading,
  media,
  className = "",
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reachStart, setReachStart] = useState(true);
  const [reachEnd, setReachEnd] = useState(false);
  const [mainSwiper, setMainSwiper] = useState<SwiperClass | null>(null);
  const isFirstSlide = activeIndex === 0;
  const isLastSlide = activeIndex === media.length - 1;
  const currentMediaItem = media[activeIndex];
  const isCurrentMediaVideo = currentMediaItem?.type === "video";

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!mainSwiper) return;

    const controlVideos = () => {
      const allVideos = mainSwiper.el.querySelectorAll("video.video-player");

      allVideos.forEach((video: HTMLVideoElement) => {
        video.pause();
      });

      const activeSlide = mainSwiper.slides[mainSwiper.activeIndex];
      const activeVideo = activeSlide?.querySelector(
        "video.video-player"
      ) as HTMLVideoElement;

      if (activeVideo) {
        activeVideo.play().catch((error) => {
          // Autoplay might be blocked by browser if not muted
          console.log("Autoplay prevented:", error);
        });
      }
    };

    controlVideos();
  }, [activeIndex, mainSwiper]);

  const handleSlideChange = (swiper: SwiperClass) => {
    setActiveIndex(swiper.activeIndex);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleOutsideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const renderMedia = (
    item: MediaItem,
    isThumbnail = false,
    isModal = false
  ) => {
    if (item.type === "image") {
      return (
        <ImageRenderer
          heading={heading}
          url={item.url}
          isThumbnail={isThumbnail}
          isModal={isModal}
          onOpenModal={!isThumbnail && !isModal ? openModal : undefined}
        />
      );
    } else if (item.type === "video") {
      return (
        <VideoRenderer
          url={item.url}
          thumbnail={item.thumbnail}
          isThumbnail={isThumbnail}
        />
      );
    }
    return null;
  };

  const isMoreThanOneImage = media.length > 1 ? true : false;

  return (
    <div className={`relative ${className}`}>
      <div className="relative pr-0! pl-0!">
        {!isCurrentMediaVideo && <IconRenderer onOpenModal={openModal} />}

        <Swiper
          onSwiper={setMainSwiper}
          spaceBetween={12}
          slidesPerView={1.025}
          freeMode={true}
          slidesOffsetAfter={40}
          breakpoints={{
            768: {
              slidesPerView: 1,
              spaceBetween: 20,
              slidesOffsetAfter: 0,
            },
          }}
          // thumbs={{
          //   swiper:
          //     thumbsSwiper && !thumbsSwiper?.destroyed ? thumbsSwiper : null,
          // }}
          modules={[FreeMode]}
          onSlideChange={handleSlideChange}
          className="cursor-pointer"
          wrapperClass={`${isMoreThanOneImage ? "" : ""}`}
          // max-md:px-5
        >
          {(media.length > 0
            ? media
            : [{ type: "image" as const, url: "/images/fallback-img.jpg" }]
          ).map((item, index) => (
            <SwiperSlide
              className="flex! h-[-webkit-fill-available] justify-center!"
              key={index}
            >
              <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl!">
                {renderMedia(item, false, true)}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="relative w-full gap-0 px-0 lg:mx-0 lg:gap-5 lg:px-7.5">
        {media.length >= 2 && (
          <button
            onClick={() => mainSwiper?.slidePrev()}
            disabled={isFirstSlide}
            aria-label="LeftSwiperArrow"
            className={`absolute top-1/2 left-0 z-10 hidden max-w-[15] -translate-y-1/2 cursor-pointer transition-opacity lg:block ${isFirstSlide ? "cursor-not-allowed opacity-20" : "opacity-100"}`}
          >
            <Image
              src={LeftSwiperArrow}
              alt="LeftSwiperArrow"
              width={70}
              height={70}
            />
          </button>
        )}

        <Swiper
          onSwiper={(swiper) => {
            setThumbsSwiper(swiper);
            setReachStart(swiper.isBeginning);
            setReachEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setReachStart(swiper.isBeginning);
            setReachEnd(swiper.isEnd);
          }}
          slidesPerView={5}
          spaceBetween={12}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Thumbs, Navigation]}
          className="thumb-swiper relative mx-4! mt-3 mb-7 overflow-hidden md:mx-0! md:mt-4.75"
          breakpoints={{
            640: { slidesPerView: 4 },
            768: { slidesPerView: 5, spaceBetween: 9 },
            1024: { slidesPerView: 6, spaceBetween: 9 },
          }}
        >
          {(media.length > 0
            ? media
            : [{ type: "image" as const, url: "/images/fallback-img.jpg" }]
          ).map((item, index) => (
            <SwiperSlide key={index} className="w-18 md:w-27.5">
              <div
                onClick={() => {
                  mainSwiper?.slideTo(index);
                  setActiveIndex(index);
                }}
                className={`aspect-square w-full overflow-hidden rounded-md border-2 transition-colors ${
                  activeIndex === index
                    ? "border-[#751E00]"
                    : "border-transparent"
                }`}
              >
                {renderMedia(item, true)}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {media.length >= 2 && (
          <button
            onClick={() => mainSwiper?.slideNext()}
            disabled={isLastSlide}
            aria-label="RightSwiperArrow"
            className={`absolute top-1/2 right-0 z-10 hidden max-w-[15] -translate-y-1/2 cursor-pointer transition-opacity lg:block ${isLastSlide ? "cursor-not-allowed opacity-20" : "opacity-100"}`}
          >
            <Image
              src={RightSwiperArrow}
              alt="RightSwiperArrow"
              width={70}
              height={70}
            />
          </button>
        )}
      </div>

      {isModalOpen && (
        <MediaModal
          media={media}
          activeIndex={activeIndex}
          onClose={closeModal}
          onSlideChange={handleSlideChange}
          onOutsideClick={handleOutsideClick}
        />
      )}
    </div>
  );
};

export default MediaGalleryThumbnailSwiper;
