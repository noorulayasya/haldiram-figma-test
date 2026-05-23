import Link from "next/link";
import StarIcon from "@/components/StarSVG/StarIconSvg";
import { StarRatingProps } from "@/types/types";

export default function Rating({
  className = "flex items-center gap-2",
  stars,
  starColor = "",
  starSize = "w-[17.73px] h-[17.73px]",
  reviewText,
  reviewHref,
  reviewAriaLabel,
  reviewColor = "",
  reviewClassName = "text-xs",
}: StarRatingProps) {
  return (
    <div className={`${className}`}>
      {/* STARS */}
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon
            key={i}
            className={`${starSize} ${starColor}`}
            filled={i < Math.round(stars)}
          />
        ))}
      </div>

      {/* REVIEW TEXT */}
      {reviewText &&
        (reviewHref ? (
          <Link
            href={reviewHref}
            className={`${reviewClassName} ${reviewColor} underline focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`}
            aria-label={reviewAriaLabel ?? `Read ${reviewText} reviews`}
          >
            ({reviewText})
          </Link>
        ) : (
          <span className={`${reviewClassName} ${reviewColor}`}>
            {reviewText}
          </span>
        ))}
    </div>
  );
}
