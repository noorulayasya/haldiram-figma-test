"use client";

import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import CommonProductCard from "../Card/CommonProductCard";
import { useRef, useState } from "react";

const OurBestsellersSection = ({
  OurBestsellersProducts,
  OurBestsellersHeading,
  SeeAllProductsLabel,
  SeeAllProductsURL,
}: any) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const isDragging = useRef(false);
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDown(true);
    if (!scrollRef.current) return;
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDown(false);
  const handleMouseUp = () => {
    setIsDown(false);

    setTimeout(() => {
      isDragging.current = false;
    }, 50);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollRef.current) return;

    isDragging.current = true;

    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  return (
    <div className="mb-18">
      <div className="mb-10! flex items-center justify-between md:mb-16!">
        <Heading
          level={2}
          className="text-default mb-3.5 leading-[1.12] font-medium md:mb-0"
        >
          {OurBestsellersHeading}
        </Heading>
        {SeeAllProductsURL && (
          <div className="hidden md:flex">
            <Button
              variant="arrowLink"
              href={SeeAllProductsURL}
              className="pr-0 text-sm/5"
            >
              {SeeAllProductsLabel}
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-11">
        {/* MOBILE VIEW: Strictly 4 products, 2 columns */}
        <div className="grid grid-cols-2 gap-4 md:hidden md:px-0">
          {OurBestsellersProducts?.slice(0, 4).map((product: any) => (
            <CommonProductCard
              key={`mobile-${product.id}`}
              card={product}
              title={product?.collectionHandle}
              layout="vertical"
              className="h-auto! border-none bg-white p-0! pb-0!"
              imageCustomSize=""
            />
          ))}
        </div>

        {/* DESKTOP VIEW: All products */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onClickCapture={(e) => {
            if (isDragging.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className="no-scrollbar **:cursor-inherit hidden gap-6 overflow-x-auto select-none md:flex"
        >
          {OurBestsellersProducts?.slice(0, 6)?.map((product: any) => (
            <CommonProductCard
              key={`desktop-${product.id}`}
              title={product?.collectionHandle}
              card={product}
              layout="vertical"
              className="border-box h-auto! max-w-93 border border-[#00000026] bg-white p-3 pb-6"
              // imageClasses="w-full h-auto! md:w-full md:h-auto!"
            />
          ))}
        </div>

        {SeeAllProductsURL && (
          <div className="flex px-4 md:hidden">
            <Button
              variant="arrowLink"
              href={SeeAllProductsURL}
              className="pr-0 text-sm/5"
            >
              {SeeAllProductsLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OurBestsellersSection;
