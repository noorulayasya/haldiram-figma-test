import { Heart } from "lucide-react";
import Image from "next/image";
import Badge from "../Badge/Badge";
import { ProductCard1Props } from "@/types/types";
import Heading from "../Heading/Heading";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import _get from "lodash/get";
import { getDiscountPercentage } from "@/utils/discountFunction";
import Rating from "../RatingAndReview/RatingReview";

function ProductCard1({
  card,
  layout = "vertical",
  isFirst = false,
  className = "",
}: ProductCard1Props) {
  const isHorizontal = layout === "horizontal" && isFirst;
  const productImg = _get(card, "featuredImage.url") || "/placeholder.png";
  const price = _get(card, "priceRange.minVariantPrice.amount", 0);
  const comparePrice = _get(
    card,
    "compareAtPriceRange.maxVariantPrice.amount",
    0
  );
  const tag = _get(card, "tags", []);
  const productTitle = _get(card, "title", "");
  const includeItems = _get(card, "metafield.value", 0);
  const discount = getDiscountPercentage(comparePrice, price);
  const starRating = _get(card, "rating.value", 0);

  return (
    <div
      className={`border-bgPrimary flex h-fit w-full items-center gap-3.5 rounded-xl border p-2.5 ${
        isHorizontal
          ? "w-full flex-row items-start pb-2.5"
          : "flex-col items-center pb-4.5"
      } ${className}`}
    >
      {/* Image */}
      <div
        className={`relative ${
          isHorizontal ? "h-full w-[45%] shrink-0" : "w-full"
        }`}
      >
        <Image
          src={card?.featuredImage?.url || "/images/fallback-img.jpg"}
          alt={card.name}
          width={270}
          height={250}
          className={`rounded-[10px] object-cover ${
            isHorizontal ? "h-full w-full" : "w-full"
          }`}
        />
      </div>
      {/* Content */}
      <div
        className={`flex flex-col ${
          isHorizontal ? "w-[50%] text-left" : "w-full px-1.5"
        }`}
      >
        <Heading
          level={3}
          className="leading-[126%] font-normal tracking-[0.04em] text-[#1E1E1E]"
        >
          {card?.name}
        </Heading>

        <p className="my-3 w-full text-left capitalize">
          Starting from{" "}
          <span className="text-default">
            ₹{card.priceRange.minVariantPrice.amount}
          </span>
        </p>
        <div className="flex items-center gap-6">
          <AddToCartButton productId={card.id} />

          {/* <button className="cursor-pointer rounded-[7px] bg-[#ff8a6559] p-2">
            <Heart className="text-[#EF6C00]" />
          </button> */}
        </div>
      </div>
    </div>
  );
}
export default ProductCard1;
