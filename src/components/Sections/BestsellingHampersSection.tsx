"use client";

import CommonProductCard from "../Card/CommonProductCard";
import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import { useRef, useState } from "react";

const BestsellingHampersSection = ({
  BestSellingHampersAPIData,
  productsList,
  OurBestsellingHeading,
  bestSellingHampersLabel,
  OurBestsellingLink,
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
      <div className="mb-9 flex items-center justify-between pr-5 pl-5 md:mb-16 md:pr-5 md:pl-7 lg:pr-2 lg:pl-0">
        <Heading
          level={2}
          className="text-default leading-[1.12] font-medium md:mb-0"
        >
          {OurBestsellingHeading}
        </Heading>

        {OurBestsellingLink && (
          <div className="hidden md:flex">
            <Button
              variant="arrowLink"
              href={OurBestsellingLink}
              className="pr-0 text-sm/5"
            >
              {bestSellingHampersLabel}
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-8 md:px-0">
        <div className="relative gap-[30px] md:flex">
          {BestSellingHampersAPIData?.collection?.image?.url && (
            <img
              className="hidden aspect-[656/595] h-auto! w-full rounded-xl object-fill lg:block lg:max-w-[30%]"
              src={BestSellingHampersAPIData?.collection?.image?.url}
              alt={BestSellingHampersAPIData?.collection?.image?.altText}
            />
          )}

          {/* MOBILE */}
          <div className="grid grid-cols-2 gap-4 px-4 md:hidden">
            {productsList &&
              productsList
                .slice(0, 3)
                .map((item: any, index: number) => (
                  <CommonProductCard
                    key={`mobile-${index}`}
                    card={item}
                    title={BestSellingHampersAPIData?.collection?.handle}
                    isFirst={index === 0}
                    layout={index === 0 ? "horizontal" : "vertical"}
                    className={`${
                      index === 0 ? "col-span-2" : "col-span-1"
                    } border-bgPrimary border bg-[#FFF6EC] p-4`}
                    classVariant={" h-[22px]! py-0!"}
                    ClassPadding={"pr-4"}
                    imageClasses="w-full h-auto!"
                  />
                ))}
          </div>

          {/* DESKTOP */}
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
            className="no-scrollbar [&_*]:cursor-inherit hidden gap-4 px-4! select-none md:flex md:overflow-x-auto lg:px-5"
          >
            {productsList &&
              productsList
                ?.slice(0, 6)
                ?.map((item: any, index: number) => (
                  <CommonProductCard
                    key={`desktop-${index}`}
                    title={BestSellingHampersAPIData?.collection?.handle}
                    card={item}
                    isFirst={false}
                    layout="vertical"
                    className="max-w-52.25 border border-[#00000026] bg-white p-4 md:max-w-70 xl:max-w-93"
                  />
                ))}
          </div>
          <div
            className="pointer-events-none absolute top-0 -right-2 z-4 hidden h-full lg:block"
            style={{
              width: "5%",
              background:
                "linear-gradient(to left, white, rgba(255,255,255,0))",
            }}
          />
        </div>

        {OurBestsellingLink && (
          <div className="flex px-4 md:hidden">
            <Button
              variant="arrowLink"
              href={OurBestsellingLink}
              className="pr-0 text-sm/5"
            >
              {bestSellingHampersLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BestsellingHampersSection;
