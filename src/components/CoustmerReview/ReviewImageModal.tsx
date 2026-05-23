"use client";

import { useEffect, useState } from "react";

type Props = {
  images: string[];
  startIndex: number;
  onClose: () => void;
};

export default function ImageModal({ images, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);

  const isFirst = index === 0;
  const isLast = index === images.length - 1;

  const prev = () => {
    if (!isFirst) setIndex((i) => i - 1);
  };

  const next = () => {
    if (!isLast) setIndex((i) => i + 1);
  };

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && !isFirst) prev();
      if (e.key === "ArrowRight" && !isLast) next();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isFirst, isLast]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-[90vw]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* IMAGE */}
        <img
          src={images[index]}
          alt={`Preview image ${index + 1}`}
          className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
        />

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 cursor-pointer text-2xl text-white"
          aria-label="Close image viewer"
        >
          ✕
        </button>

        {/* PREV */}
        <button
          onClick={prev}
          disabled={isFirst}
          aria-disabled={isFirst}
          aria-label="Previous image"
          className={`absolute top-1/2 left-2 -translate-y-1/2 text-3xl ${isFirst ? "cursor-not-allowed text-white/30" : "cursor-pointer text-white"} `}
        >
          ‹
        </button>

        {/* NEXT */}
        <button
          onClick={next}
          disabled={isLast}
          aria-disabled={isLast}
          aria-label="Next image"
          className={`absolute top-1/2 right-2 -translate-y-1/2 text-3xl ${isLast ? "cursor-not-allowed text-white/30" : "cursor-pointer text-white"} `}
        >
          ›
        </button>
      </div>
    </div>
  );
}
