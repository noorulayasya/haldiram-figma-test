"use client";

import type { RatingProgressProps } from "@/types/types";

const MAX_STARS = 5;

/* Solid Star Icon */
type StarIconProps = {
  filled?: boolean;
};

function StarIcon({ filled = false }: StarIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill={filled ? "#D06223" : "#0000000F"}
      />
    </svg>
  );
}

export default function RatingProgressBar({
  totalReviews,
  ratings,
}: RatingProgressProps) {
  return (
    <div
      className="mx-auto flex max-w-[280px] flex-col gap-3"
      role="group"
      aria-label="Rating distribution"
    >
      {ratings.map(({ stars, count }) => {
        // Progress based on star value (not review count)
        const percent = (stars / MAX_STARS) * 100;

        return (
          <div key={stars} className="flex items-center gap-3">
            {/* Always 5 stars */}
            <div className="flex shrink-0 gap-1">
              {Array.from({ length: MAX_STARS }).map((_, i) => (
                <StarIcon key={i} filled={i < stars} />
              ))}
            </div>

            {/*  Progress bar */}
            <div
              className="h-2 w-full overflow-hidden rounded-lg bg-[#0000000F]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label={`${stars} star rating`}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${percent}%`,
                  backgroundColor: "#D06223",
                }}
              />
            </div>

            {/*  Review count */}
            <span className="text-[14px] text-black/40">({count})</span>
          </div>
        );
      })}
    </div>
  );
}
