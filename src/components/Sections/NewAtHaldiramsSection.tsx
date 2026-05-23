"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Heading from "../Heading/Heading";
import SwiperWrapper from "../Slider/SwiperWrapper";
import CommonProductCard from "../Card/CommonProductCard";
import { commonProductsMapper } from "@/utils/commonProductsMapper";

export default function NewAtHaldiramsSection({
  data,
  NewAtHaldiramsHeading,
}: any) {
  const [prevBtn, setPrevBtn] = useState<HTMLButtonElement | null>(null);
  const [nextBtn, setNextBtn] = useState<HTMLButtonElement | null>(null);

  const formattedProducts = commonProductsMapper(
    data?.data?.collection?.products?.nodes
  );

  return (
    <div className="max-width-container mb-[72px] bg-white">
      <div className="mb-10.5 flex items-center justify-between md:mb-16 md:px-0!">
        <Heading level={2} className="text-default leading-[1.12] font-medium">
          {NewAtHaldiramsHeading}
        </Heading>

        <div className="flex gap-2">
          <button
            ref={(node) => setPrevBtn(node)}
            className="cursor-pointer md:p-2"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            ref={(node) => setNextBtn(node)}
            className="cursor-pointer md:p-2"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <SwiperWrapper
        prevEl={prevBtn}
        nextEl={nextBtn}
        items={formattedProducts}
        wrapperClass=""
        slidesPerView={1}
        spaceBetween={16}
        swiperSlideClasses={
          "h-[-webkit-fill-available]! md:max-w-[1240px]! md:w-full"
        }
        breakpoints={{
          768: {
            slidesPerView: 1.1,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 1.3,
            spaceBetween: 32,
          },
          1280: {
            slidesPerView: 1.4,
          },
          1440: {
            slidesPerView: 1.6,
          },
        }}
        renderItem={(item: any) => (
          <>
            {/* Show vertical card on mobile, horizontal on desktop */}
            <div className="manageWidth h-[-webkit-fill-available] md:hidden">
              <CommonProductCard
                card={item}
                title={item?.collectionHandle}
                layout="vertical"
                isFirst={false}
                className="manageHeight h-[-webkit-fill-available]! border-none"
                invertBadges={true}
              />
            </div>
            <div className="hidden h-[-webkit-fill-available]! md:block">
              <CommonProductCard
                card={item}
                title={item?.collectionHandle}
                layout="horizontal"
                isFirst={true}
                className="h-full! rounded-[24px]! border border-[#9B000021] bg-[#FFF6EC] px-5 py-5"
                contentClasses="items-stretch px-2 md:px-4 lg:px-0 lg:my-0 flex-1 justify-between self-stretch h-auto!"
                containerClass="md:mb-0 lg:mb-0 lg:pb-[18.23px]"
                priceClassName="md:mb-0 lg:mb-0"
                buttonParentClass="mt-auto! w-full self-end"
                imageClasses="lg:pb-0! w-full h-auto!"
                badgeClass="lg:px-0!"
              />
            </div>
          </>
        )}
      />
    </div>
  );
}
