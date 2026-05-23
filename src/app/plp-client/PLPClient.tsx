"use client";

import { useEffect, useState, useRef } from "react";
import { useAtom } from "jotai";
import {
  productsAtom,
  sortAtom,
  isFilterActiveAtom,
  filterAtom,
} from "@/store/FilterAtom";
import { collectionAtom } from "@/store/collectionAtoms";
import { filterOptionsAtom } from "@/store/filterOptionsAtoms";
import { siteCopyAtom } from "@/store/siteCopyAtom";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Heading from "@/components/Heading/Heading";
import IconCard from "@/components/Card/IconCard";
import FilterSortBar from "@/components/FilterSortBy/FilterSortBy";
import { notFound } from "next/navigation";
import { getCopy } from "@/utils/common.utils";
import CommonProductCard from "@/components/Card/CommonProductCard";

export default function PLPClient({
  category,
  siteCopy,
  initialData,
  initialProducts,
  iconCategories,
  // breadcrumbItems,
}: any) {
  const [products, setProducts] = useAtom(productsAtom);
  const [, setCollection] = useAtom(collectionAtom);
  const [, setFilterOptions] = useAtom(filterOptionsAtom);
  const [, setSiteCopyGlobal] = useAtom(siteCopyAtom);
  const [currentFilter] = useAtom(filterAtom);
  const [visibleCount, setVisibleCount] = useState(8);
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const [storeShowCardValue, setStoreShowCardValue] = useState<number>(0);

  useEffect(() => {
    setSiteCopyGlobal(siteCopy);
    setCollection(category);
    setProducts(initialProducts);
    setFilterOptions(initialData?.products?.filters || []);
  }, [category, siteCopy, initialProducts, initialData]);

  if (!initialData) notFound();

  useEffect(() => {
    const handleResize = () => {
      setStoreShowCardValue(window.innerWidth <= 1024 ? 6 : 8);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setVisibleCount(storeShowCardValue);
  }, [storeShowCardValue]);

  // handleShowMore remains the same...
  const handleShowMore = () => {
    if (visibleCount >= products.length) {
      setVisibleCount(storeShowCardValue);

      setTimeout(() => {
        if (buttonRef.current) {
          const rect = buttonRef.current.getBoundingClientRect();
          const scrollTop =
            window.pageYOffset || document.documentElement.scrollTop;
          const targetScroll =
            rect.top + scrollTop - window.innerHeight + rect.height;
          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }
      }, 100);
    } else {
      setVisibleCount((prev) =>
        Math.min(prev + storeShowCardValue, products.length)
      );
    }
  };

  return (
    <div className="flex flex-col gap-8 md:gap-2 lg:gap-2">
      <div className="no-scrollbar flex gap-3.5 overflow-x-auto bg-[#FFF6EC] px-4 py-3.5 md:justify-center md:gap-10 md:py-6 lg:justify-center lg:gap-[76.81px] lg:py-6">
        {iconCategories.map((cat: any) => (
          <IconCard
            key={cat.id}
            data={cat}
            size="large"
            customSize="w-[67px] h-[67px] md:w-23 md:h-23"
          />
        ))}
      </div>

      <div className="max-width-container">
        <div className="pl-0! md:py-2 lg:py-2">
          {/* <Breadcrumb items={breadcrumbItems} /> */}
          <Breadcrumb classPadding={"px-0!"} />
        </div>

        <div className="mx-auto flex w-full flex-col gap-6 md:gap-8 lg:gap-8 lg:px-0">
          <Heading
            level={2}
            className="mt-5 leading-[112%] tracking-[1.61%] text-[#AF431D]"
          >
            {initialData?.title}
          </Heading>
          <FilterSortBar />

          {products?.length > 0 ? (
            <>
              <div
                className={`grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7 lg:gap-7 2xl:grid-cols-4 ${products.length <= 8 ? "mb-14 md:mb-17" : ""}`}
              >
                {products.slice(0, visibleCount).map((product: any) => (
                  <CommonProductCard
                    key={product.id}
                    title={initialData?.handle}
                    card={product}
                    className="border border-[#00000026] bg-white p-4"
                    classVariant={" h-[22px]! py-0!"}
                    priceRange={currentFilter.price}
                  />
                ))}
              </div>

              {products.length > 8 && (
                <div
                  ref={buttonRef}
                  className="mb-14 flex justify-center px-2.5 py-1 md:mb-17"
                >
                  <button
                    onClick={handleShowMore}
                    className="cursor-pointer text-[15px]! leading-[150%] font-medium tracking-[4%] text-[#1E1E1E] underline underline-offset-[20%] md:text-[16px]!"
                  >
                    {visibleCount >= products.length
                      ? "Show Less"
                      : "Show More"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center px-4 py-20">
              <p className="text-center text-lg font-medium text-gray-500 md:text-xl">
                {getCopy(
                  siteCopy,
                  "custom.empty_category_message",
                  "No Product available under this category"
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
