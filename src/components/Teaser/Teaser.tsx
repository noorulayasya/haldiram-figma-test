import React from "react";
import ImageCard from "@/components/ImageComponent/ImageComp";
import { BannerProps } from "@/types/types";
import Heading from "../Heading/Heading";

type BackgroundType = "image" | "video";

interface TeaserProps extends BannerProps {
  backgroundType?: BackgroundType;
}

const isVideoFile = (src: string) =>
  src.endsWith(".mp4") || src.endsWith(".webm");
const isGifFile = (src: string) => src.endsWith(".gif");

const Teaser: React.FC<TeaserProps> = ({
  data,
  image,
  className = "w-full h-full object-cover",
  parentClassName,
  backgroundType = "image",
}) => {
  const shouldRenderVideo = backgroundType === "video" && isVideoFile(image);

  return (
    <div
      className={`relative flex h-screen w-full items-center overflow-hidden md:h-screen ${parentClassName}`}
    >
      {/* Background */}
      {shouldRenderVideo ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover"
        >
          <source src={image} type="video/mp4" />
        </video>
      ) : (
        <ImageCard
          src={image || "/images/fallback-img.jpg"}
          alt={data?.title}
          className={`${className} absolute inset-0 z-0`}
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-black/40" />

      {/* Content */}

      <div className="max-width-container absolute inset-0 z-1 flex items-center justify-center lg:justify-start">
        <div className="max-w-2xl px-4 text-center text-white md:px-0 lg:w-125 lg:text-left">
          {data.title && (
            <Heading
              level={2}
              className="mb-3.5 !text-[30px] font-normal capitalize lg:text-[48px]! lg:leading-[50px]"
            >
              {data.title}
            </Heading>
          )}

          {data.description && (
            <p className="mb-6 text-sm text-[#FFFFFF] lg:text-[18px]!">
              {data.description}
            </p>
          )}

          {data.buttonText && (
            <button className="cursor-pointer rounded-md bg-[#FFF6EC] px-3 py-2 text-sm text-[#1E1E1E] transition hover:bg-gray-200 lg:px-4 lg:py-3 lg:text-[20px]">
              {data.buttonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Teaser;
