"use client";

import { useState } from "react";
import { CustomerReview } from "@/types/types";
import Heading from "../Heading/Heading";
import Rating from "../RatingAndReview/RatingReview";
import ReadMoreText from "../ReadMoreText/ReadMoreText";
import ImageModal from "../CoustmerReview/ReviewImageModal";

type Props = {
  data: CustomerReview;
};

export default function CustomerReviewCard({ data }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <article
        className="space-y-4 border-b border-gray-200 py-6"
        aria-labelledby={`review-title-${data.id}`}
      >
        {/* HEADER */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <Heading
              level={4}
              id={`review-title-${data.id}`}
              className="leading-[136%] font-normal tracking-[0.12em] uppercase"
            >
              {data.name}
            </Heading>

            {data.verified && (
              <Heading
                level={6}
                aria-label="Verified customer"
                className="font-montreal tracking-[0.08em] text-[#751E00] uppercase"
              >
                Verified Customer
              </Heading>
            )}
          </div>
          <Rating starSize="w-[16px] h-[16px]" stars={5} />
        </div>
        {/* TITLE */}
        <Heading
          level={4}
          className="font-normal tracking-[0.03em] text-[#AF431D]"
        >
          {data.title}
        </Heading>

        {/* DESCRIPTION */}
        <ReadMoreText
          text={data.description}
          className="font-montreal text-[15px] tracking-[0.04em] text-black/60 capitalize"
        />

        {/* IMAGES */}
        {data.images?.length > 0 && (
          <div className="flex gap-3" role="group" aria-label="Review images">
            {data.images.slice(0, 4).map((img, i) => {
              const extraCount = data.images.length - 3;
              const isLastVisible = i === 3 && data.images.length > 4;

              return (
                <button
                  key={i}
                  onClick={() => {
                    setActiveIndex(i);
                    setIsOpen(true);
                  }}
                  className="relative h-16 w-16 cursor-pointer focus:outline-none"
                  aria-label={`Open image ${i + 1}`}
                >
                  <img
                    src={img}
                    alt={`Customer review image ${i + 1}`}
                    className="h-full w-full rounded-md object-cover"
                    loading="lazy"
                  />

                  {isLastVisible && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/60 text-sm font-semibold text-white">
                      +{extraCount}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* DATE */}
        <time
          className="font-montreal text-[12px] tracking-[0.14px] text-black/38"
          dateTime={data.date}
        >
          {data.date}
        </time>
      </article>

      {/* IMAGE MODAL */}
      {isOpen && (
        <ImageModal
          images={data.images}
          startIndex={activeIndex}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
