"use client";

import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import CommonProductCard from "../Card/CommonProductCard";
import { Product } from "@/types/types";
import { useRef, useState } from "react";

const SeeMoreHamperSection = ({
  SeeMoreProducts,
  SeeMoreHampersHeading,
  SeeMoreHampersLabel,
  SeeMoreHampersURL,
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
    <div className="space-y-8 py-5 md:px-0 md:py-12 lg:py-12">
      <div className="max-width-container mb-8! flex justify-between px-4! pr-0! pl-0! md:mb-16! md:px-0! lg:px-0!">
        <Heading
          level={2}
          className="text-default w-full text-start leading-[112%] font-normal md:tracking-[0.51px] lg:tracking-[0.51px]"
        >
          {SeeMoreHampersHeading}
        </Heading>
        <div className="max-md:hidden">
          {SeeMoreHampersURL && (
            <Button
              variant="arrowLink"
              href={SeeMoreHampersURL}
              className="max-md:hidden md:text-[18px] md:font-normal"
            >
              {SeeMoreHampersLabel}
            </Button>
          )}
        </div>
      </div>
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
        className={`no-scrollbar [&_*]:cursor-inherit flex gap-4 overflow-x-auto px-0 select-none sm:px-0 md:gap-6 lg:px-0`}
      >
        {SeeMoreProducts?.map((product: Product, index: number) => {
          return (
            <CommonProductCard
              key={index}
              card={product}
              title={product?.collectionHandle}
              isFirst={index === 0}
              className="max-w-62 rounded-[14.22px]! border border-[#D0622354] bg-white p-2.5 pb-5 md:max-w-93 md:rounded-[18px]! md:p-3 md:pb-6 lg:rounded-[18px]!"
              addToCartRadius="rounded-[4.2px]! md:rounded-[5.31px]! lg:rounded-[5.31px]!"
            />
          );
        })}
      </div>
      <div className="px-5 md:hidden">
        {SeeMoreHampersURL && (
          <Button
            variant="arrowLink"
            href={SeeMoreHampersURL}
            className="md:hidden"
          >
            {SeeMoreHampersLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default SeeMoreHamperSection;
