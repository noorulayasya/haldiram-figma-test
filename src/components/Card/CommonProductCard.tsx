"use client";
import { useState, useEffect, useMemo } from "react";
import Heading from "../Heading/Heading";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import { ProductCard1Props } from "@/types/types";
import Badge from "../Badge/Badge";
import Link from "next/link";
import { IncludedItemsPills } from "../ItemsIncludedPill/ItemsIncludedPill";

function CommonProductCard({
  card,
  layout = "vertical",
  isFirst = false,
  className = "",
  contentClasses = "",
  imageClasses = "",
  invertBadges = false,
  smallBadges = false,
  topPickSmallCard = false,
  addToCartRadius,
  containerClass,
  priceClassName,
  buttonParentClass,
  badgeClass,
  imageCustomSize,
  classVariant,
  ClassPadding,
  title,
  priceRange,
}: ProductCard1Props) {
  const isHorizontal = layout === "horizontal" && isFirst;
  const variants = card?.variants || [];

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const displayImages = useMemo(() => {
    if (selectedVariant?.images?.length > 0) return selectedVariant.images;

    if (card?.images?.length > 0) return card.images;

    if (card?.image) {
      return [{ url: card.image, altText: card.altText || card.name }];
    }

    return [
      {
        url: "/images/fallback-img.jpg",
        altText: "product-image",
      },
    ];
  }, [selectedVariant, card]);

  useEffect(() => {
    if (!isHovering || displayImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === displayImages.length - 1 ? 0 : prev + 1
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [isHovering, displayImages]);

  useEffect(() => {
    if (!priceRange || variants.length <= 1) return;
    const [minPrice, maxPrice] = priceRange;
    if (minPrice === 0 && maxPrice === 0) return;

    const matchingVariant = variants.find(
      (v) => v.price >= minPrice && v.price <= maxPrice
    );
    if (matchingVariant) setSelectedVariant(matchingVariant);
  }, [priceRange]);

  const currentImage = displayImages[currentImageIndex];

  const displayImage = currentImage?.url;
  const displayAlt =
    currentImage?.altText || card?.altText || card?.name || "Product Image";

  const isAvailable = card?.availableForSale === true;

  const discount =
    selectedVariant?.compareAtPrice &&
    selectedVariant?.price &&
    selectedVariant.compareAtPrice > selectedVariant.price
      ? Math.round(
          ((selectedVariant.compareAtPrice - selectedVariant.price) /
            selectedVariant.compareAtPrice) *
            100
        )
      : 0;

  const smallCardStyles = topPickSmallCard
    ? {
        container:
          "pt-[9.48px] pb-[4.74px] px-[9.48px] rounded-[14px] border border-[#D0622354]",
        heading:
          "md:text-[15px]! pb-[5px] tracking-[2%] leading-[114.9%] text-[#000000] font-normal ",
        price:
          "text-[16px]! text-[#000000] font-normal tracking-[4%] leading-[118%] capitalize",
        image: "rounded-[6.7px] h-[137.42px]!",
        button:
          "text-[16.6px]! font-medium uppercase tracking-[4%] leading-[100%] text-[#FFFFFF] bg-[#AF431D] rounded-[4.2px]!",
      }
    : {
        container: "",
        heading: "",
        price: "",
        image: "",
        description: "",
        button: "",
      };

  return (
    <div
      className={`flex h-auto w-full items-center rounded-xl px-2 py-2 select-none ${
        isHorizontal
          ? `w-full flex-row items-start gap-4 ${ClassPadding}`
          : "flex-col items-center gap-1.5"
      } ${className} ${smallCardStyles.container}`}
    >
      <Link
        draggable={false}
        href={`/product/${title}/${card.handle}`}
        className={`block ${
          isHorizontal ? "h-full w-[47.5%] shrink-0" : "w-full"
        }`}
      >
        <div
          className="relative w-full"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            setCurrentImageIndex(0);
          }}
        >
          <div
            className={`image-container aspect-square h-45 w-full pb-[9px] md:h-60 md:pb-[18px] xl:h-86.5 ${imageClasses} ${smallCardStyles.image} ${isHorizontal ? "h-[190px] w-full" : ""} ${imageCustomSize}`}
          >
            <img
              src={displayImage}
              alt={displayAlt}
              loading="lazy"
              className={`h-full w-full rounded-[8px]! object-fill md:rounded-[12px]!`}
            />
          </div>

          {invertBadges ? (
            <div
              className={`absolute inset-0 top-2 z-4 flex items-start justify-between px-1.5 md:px-3 ${smallBadges && "px-1.5!"} ${badgeClass}`}
            >
              {/* LEFT BADGE (inverted) */}
              {discount > 0 && (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label={`${discount}% OFF`}
                  variant="discount"
                />
              )}

              {/* RIGHT BADGE (inverted) */}
              {card?.includedItems?.length > 0 ? (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label={`${card.includedItems.length} Items`}
                  variant="items"
                />
              ) : discount > 0 ? (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label="Sale"
                  variant="items"
                />
              ) : null}
            </div>
          ) : (
            <div
              className={`absolute inset-0 top-2 z-4 flex items-start justify-between px-1.5 md:px-3 ${smallBadges && "px-1.5!"} ${badgeClass}`}
            >
              {/* LEFT BADGE */}
              {card?.includedItems?.length > 0 ? (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label={`${card.includedItems.length} Items`}
                  variant="items"
                />
              ) : discount > 0 ? (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label="Sale"
                  variant="items"
                />
              ) : null}

              {/* RIGHT BADGE */}
              {discount > 0 && (
                <Badge
                  className={`${smallBadges && "text-[10px]!"}`}
                  label={`${discount}% OFF`}
                  variant="discount"
                />
              )}
            </div>
          )}
        </div>
      </Link>

      <div
        className={`flex h-full flex-col gap-2 md:gap-3 ${
          isHorizontal ? "w-[50%] text-left" : "w-full px-1.5"
        } ${contentClasses}`}
      >
        {/* TITLE */}
        <Link draggable={false} href={`/product/${title}/${card.handle}`}>
          <Heading
            level={3}
            className={`line-clamp-2 !text-[16px] leading-[126%] font-normal tracking-[0.04em] text-[#1E1E1E] capitalize md:!text-[24px] ${smallCardStyles.heading} ${topPickSmallCard ? "h-[40px]" : "min-h-[40px] md:min-h-[64px]"}`}
          >
            {card?.name?.toLowerCase()}
          </Heading>
        </Link>

        {/* INCLUDED ITEMS */}
        {card?.includedItems?.length > 0 && (
          <IncludedItemsPills includedItems={card.includedItems} />
        )}

        {/* VARIANTS */}
        {variants?.length > 1 && (
          <div className="no-scrollbar flex flex-wrap gap-2 overflow-x-auto">
            {variants
              .filter((v) => v.title && v.title !== "Default Title")
              .filter((v) => {
                if (!priceRange) return true;
                const [minPrice, maxPrice] = priceRange;
                if (minPrice === 0 && maxPrice === 0) return true;
                return v.price >= minPrice && v.price <= maxPrice;
              })
              .map((v, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedVariant(v)}
                  className={`${classVariant} cursor-pointer rounded-md px-2 py-1 text-sm font-medium transition-colors ${
                    selectedVariant?.id === v.id
                      ? "text-default border border-[#EF6C00] bg-[#FFF3E0]"
                      : "border border-gray-400 text-gray-600 opacity-60"
                  }`}
                >
                  {v.title}
                </div>
              ))}
          </div>
        )}

        {/* DESCRIPTION */}
        {card?.shortDescription && (
          <>
            <p className="mb-3 line-clamp-2 border-b border-gray-100 text-sm text-[#3A3A3A] opacity-70 md:hidden">
              {card.shortDescription}
            </p>

            <p
              className={`mb-3 line-clamp-3 hidden border-b border-gray-100 text-sm text-[#3A3A3A] opacity-70 md:block ${containerClass}`}
            >
              {card.shortDescription}
            </p>
          </>
        )}

        {/* PUSH EVERYTHING DOWN */}
        <div className="mt-auto flex flex-col gap-3">
          {/* PRICE */}
          <p
            className={`flex items-center gap-2 ${priceClassName} ${smallCardStyles.price}`}
          >
            {selectedVariant?.compareAtPrice !== undefined &&
              selectedVariant?.compareAtPrice > selectedVariant?.price && (
                <span className="text-sm text-gray-400 line-through md:text-lg">
                  ₹{selectedVariant.compareAtPrice}
                </span>
              )}

            <span
              className={`text-default ${
                topPickSmallCard
                  ? smallCardStyles.price
                  : "text-[15px] md:text-xl"
              }`}
            >
              ₹{selectedVariant?.price}/-
            </span>
          </p>

          {/* BUTTON */}
          <div className={`flex items-center gap-3 ${buttonParentClass}`}>
            {isAvailable ? (
              <AddToCartButton
                productId={selectedVariant?.id}
                maxQuantity={selectedVariant?.quantityAvailable}
                extraClasses={
                  topPickSmallCard ? smallCardStyles.button : "text-[#FFFFFF]"
                }
                zeroPaddingInPlusMinusBtns={true}
                customRadius={addToCartRadius}
              />
            ) : (
              <button
                disabled
                className="w-full cursor-not-allowed rounded-md bg-gray-300 px-4 py-2 text-gray-600"
              >
                Out of Stock
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommonProductCard;
