"use client";

import { ProductCardProps } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { truncateStringData } from "@/utils/truncate.util";
import { useState } from "react";

export default function ProductCard({
  product,
  bestsellingHandle,
}: ProductCardProps) {
  const ratingValue = product.rating?.value
    ? JSON.parse(product.rating.value)?.value
    : null;

  const ratingCount = product.ratingCount?.value ?? null;
  const [imgLoaded, setImgLoaded] = useState(false);

  const collectionHandle =
    product?.collections?.nodes?.[0]?.handle ?? bestsellingHandle;
  return (
    <Link
      href={`/product/${collectionHandle}/${product.handle}`}
      className="h-full"
    >
      <div className="flex h-full gap-2.5 rounded-lg border border-[#FFC0A9] bg-[#FFF6EC] p-3 [@media(min-width:1280px)_and_(max-width:1500px)]:max-h-[170px]">
        <div className="relative h-25 w-25 shrink-0">
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse rounded-md bg-gray-100" />
          )}

          <Image
            src={product?.featuredImage?.url || "/images/fallback-img.jpg"}
            alt={product.title}
            width={100}
            height={100}
            priority={false}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`aspect-square rounded-md object-contain`}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex h-full flex-col">
          <p className="text-sm leading-tight font-semibold"></p>

          <p className="font-[Rumelaz] text-[16px]! leading-tight font-normal tracking-[4%]">
            {truncateStringData(product.title, 50)}
          </p>

          {/* Rating */}
          {/* {ratingValue && (
        <div className="mt-1 text-xs text-yellow-500">
          ⭐ {ratingValue}
          {ratingCount && (
            <span className="ml-1 text-gray-500">({ratingCount})</span>
          )}
        </div>
      )} */}

          {/* Price */}
          <p className="mt-auto text-sm font-normal text-[#D06223] capitalize">
            ₹{product?.variants?.nodes[0]?.price?.amount}/-
          </p>
        </div>
      </div>
    </Link>
  );
}
