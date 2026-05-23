"use client";

import Tabs from "@/components/GenericTabs/GenericTabs";
import Heading from "../Heading/Heading";
import IconCard from "../Card/IconCard";
import Button from "../Button/Button";
import { useState, useEffect } from "react";
import CommonProductCard from "../Card/CommonProductCard";
import { searchCollectionProducts } from "@/services/searchCollectionProducts.service";
import SwiperWrapper from "../Slider/SwiperWrapper";
import { commonProductsMapper } from "@/utils/commonProductsMapper";
import { toSlug } from "@/utils/common.utils";

type Props = {
  title: string;
  subHeading?: string;
  categories: any[];
  SeeAllHamperHeading: string;
  SeeAllHamperURL: string;
};

const ReadyMadeHampersSection = ({
  title,
  subHeading,
  categories,
  SeeAllHamperHeading,
  SeeAllHamperURL,
}: Props) => {
  const [activeId, setActiveId] = useState(categories?.[0]?.id);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const activeCategory = categories.find((c) => c.id === activeId);
  const collectionHandle = activeCategory?.collectionHandle;

  /* fetch when tab changes */
  useEffect(() => {
    if (!collectionHandle) return;

    setLoading(true);

    searchCollectionProducts(collectionHandle).then((res) => {
      const mapped = commonProductsMapper(res || []);
      setProducts(mapped);
      setLoading(false);
    });
  }, [collectionHandle]);

  const tabItems = categories.map((cat) => ({
    id: cat.id,

    trigger: (
      <IconCard
        data={{
          id: cat.id,
          label: cat.label,
          imageUrl: cat.imageUrl,
        }}
        isActive={activeId === cat.id}
        onClick={() => setActiveId(cat.id)}
        hasOutline
        showUnderline
        outlineColor="#AF431D"
        borderWidth="2"
        size="medium"
        extraClass="gap-[12.52px] md:gap-[11px] lg:gap-[11px] max-w-[105px] lg:max-w-[144px] w-full"
        extraImageContainerClass="mb-0!"
        extraTitleClass="md:pb-2 lg:pb-2"
        customSize="w-[92px] h-[92px] md:w-[96px] md:h-[96px] lg:w-[98.3px] lg:h-[98.3px]"
      />
    ),

    content: (
      <>
        {loading ? (
          <div className="no-scrollbar mt-5 flex gap-5 overflow-x-auto px-5 md:px-5 lg:px-27">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-52.5 md:w-93">
                <ProductCardSkeleton />
              </div>
            ))}
          </div>
        ) : products?.length > 0 ? (
          <div className="max-width-container w-full pt-11.25 md:pt-9">
            <div className="w-full">
              <SwiperWrapper
                items={products.slice(0, 6)}
                renderItem={(item: any) => (
                  <CommonProductCard
                    card={item}
                    title={cat?.collectionHandle}
                    className="h-full! w-full border border-[#00000026] md:gap-0! md:rounded-[18px]!"
                    imageClasses="w-full h-auto!"
                    contentClasses="top-picks-cart-text"
                  />
                )}
                slidesPerView={1.2}
                spaceBetween={12}
                slidesOffsetAfter={36}
                wrapperClass=""
                swiperSlideClasses="h-auto! w-full"
                scrollMode="free"
                breakpoints={{
                  480: {
                    slidesPerView: 1,
                    spaceBetween: 12,
                    slidesOffsetAfter: 80,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                    slidesOffsetAfter: 80,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                  },
                  1440: {
                    slidesPerView: 3,
                    spaceBetween: 28,
                    slidesOffsetAfter: 224,
                  },
                  1920: {
                    slidesPerView: 4,
                    spaceBetween: 32,
                    slidesOffsetAfter: 30,
                  },
                }}
              />
            </div>
          </div>
        ) : (
          <div className="flex h-40 items-center justify-center text-lg md:text-2xl">
            No products to show here
          </div>
        )}
      </>
    ),
  }));

  return (
    <div className="py-0">
      <div className="mt-11 px-12 text-center md:mt-18 md:mb-12">
        <Heading
          level={2}
          className="text-default mb-3.5 leading-[1.12] font-medium md:tracking-[0.5152px]"
        >
          {title}
        </Heading>

        <div className="text-[15px] tracking-[0.6px] text-[#797979] md:text-[18px] md:tracking-[1.44px] md:text-[#1E1E1E]">
          {subHeading}
        </div>
      </div>

      <div className="flex flex-col gap-8 md:mb-18 md:gap-14.25">
        <Tabs
          items={tabItems}
          containerClassName="flex justify-between overflow-x-auto no-scrollbar gap-6 sm:gap-8 items-end md:item-center md:justify-center md:gap-9 bg-white px-5 sm:px-8 pt-4 md:pt-0"
        />

        {SeeAllHamperURL && products?.length > 0 && (
          <div className="mb-[68px] flex justify-center px-1">
            <Button
              variant="arrowLink"
              href={`${SeeAllHamperURL}?tab=${toSlug(activeCategory?.label ?? "")}`}
              className="pr-0"
            >
              {SeeAllHamperHeading}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

function ProductCardSkeleton({ isHorizontal = false }) {
  return (
    <div
      className={`mt-10 flex w-full rounded-xl bg-white shadow-sm ${
        isHorizontal
          ? "flex-row items-start gap-4"
          : "flex-col items-center gap-2"
      } animate-pulse`}
    >
      {/* Image */}
      <div
        className={`${
          isHorizontal ? "w-[47.5%]" : "w-full"
        } aspect-square rounded-[10px] bg-gray-200`}
      />

      {/* Content */}
      <div
        className={`flex flex-col ${isHorizontal ? "w-[50%]" : "w-full px-2"}`}
      >
        {/* Title */}
        <div className="mt-3 h-5 w-3/4 rounded bg-gray-200" />

        {/* Variants */}
        <div className="mt-3 flex gap-2">
          <div className="h-6 w-12 rounded bg-gray-200" />
          <div className="h-6 w-16 rounded bg-gray-200" />
          <div className="h-6 w-10 rounded bg-gray-200" />
        </div>

        {/* Button */}
        <div className="mt-4 h-9 w-32 rounded-md bg-gray-300 shadow-sm" />
      </div>
    </div>
  );
}

export default ReadyMadeHampersSection;
