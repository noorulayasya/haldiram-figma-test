"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import BlogDetailCard from "../Card/BlogDetailCard";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import clsx from "clsx";
import Link from "next/link";

interface BlogListProps {
  allData: { [key: string]: any[] };
  tabsData: { label: string; value: string }[];
  sortCategories: {
    id: string;
    handle: string;
    label: string;
    order: number;
  }[];
  title?: string;
  description?: string;
}

export default function BlogList({
  allData,
  tabsData,
  sortCategories,
  title,
  description,
}: BlogListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const validTabs = tabsData.filter(
    (tab) => allData[tab.value] && allData[tab.value].length > 0
  );

  const initialTab =
    searchParams.get("tab") &&
    validTabs.some((t) => t.value === searchParams.get("tab"))
      ? searchParams.get("tab")
      : validTabs[0]?.value;

  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [isOpen, setIsOpen] = useState(false);
  const [visibleItems, setVisibleItems] = useState(12);
  const currentTabData = allData[activeTab] || [];

  const categories = [
    "All",
    ...Array.from(
      new Set(
        currentTabData.flatMap((item) =>
          Array.isArray(item.category)
            ? item.category.map((cat) => cat?.trim())
            : [item.category?.trim()]
        )
      )
    ).filter(Boolean),
  ];

  let filteredData = [...currentTabData];

  /**
   * SORT FILTER
   */
  //

  if (sortBy === "latest") {
    filteredData = [...filteredData].reverse();
  } else if (sortBy === "trending-now") {
    filteredData = filteredData.filter((item) => item.isTrending);
  } else if (sortBy !== "newly-added") {
    filteredData = filteredData.filter(
      (item) =>
        item.sortCategory
          ?.trim()
          ?.toLowerCase()
          ?.replace(/'/g, "")
          ?.replace(/\s+/g, "-") === sortBy.trim()?.toLowerCase()
    );
  }
  /**
   * CATEGORY FILTER
   */
  filteredData = filteredData.filter((item) => {
    if (selectedCategory === "All") return true;

    const itemCategories = Array.isArray(item.category)
      ? item.category
      : [item.category];

    return itemCategories.some(
      (cat) =>
        cat?.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
    );
  });


  const paginatedData = filteredData.slice(0, visibleItems);

  const displaySortName =
    sortCategories.find((cat) => cat.handle === sortBy)?.label || "Sort By";

  const isAllVisible = visibleItems >= filteredData.length;

  return (
      <section className="max-width-container mx-auto w-full max-w-full py-[32.71px] md:pt-[10px] md:pb-[84px]">
        <div className="mb-5 flex justify-center md:justify-start md:py-[10px] md:pb-[22px]">
          <div className="mx-auto md:mx-0">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/Blog" },
              ]}
            />
          </div>
        </div>

      <div className="mb-8">
        <h2 className="pb-[12px] text-center text-[28px] text-[#AF431D] md:text-left md:text-[42px]">
          {title}
        </h2>

          {description && (
            <p className="hidden text-center text-[#330806] md:block md:text-left md:text-[18px]">
              {description}
            </p>
          )}
        </div>

      <div className="mb-4 flex flex-col justify-between gap-[16px] md:flex-row md:gap-0">
        {/* Tabs */}
        <div className="flex justify-center gap-10 md:justify-start">
          {validTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveTab(tab.value);
                setVisibleItems(12);
                router.push(`/Blog-List?tab=${tab.value}`);
              }}
              className="cursor-pointer text-[14.31px] tracking-widest text-[#AF431D] uppercase"
            >
              <div className="relative w-fit">
                {tab.label}
                <div
                  className={`absolute bottom-0 left-0 h-0.5 w-full transition-all duration-300 ${
                    activeTab === tab.value ? "bg-[#AF431D]" : "bg-[#FFEBD3]"
                  }`}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Sort */}
{/* Sort */}
{sortCategories?.length > 0 && (
  <div className="relative w-full md:w-[360px]">
    <div
      onClick={() => setIsOpen(!isOpen)}
      className={`flex cursor-pointer items-center justify-between px-4 py-4 text-[#1E1E1E] ${
        isOpen
          ? "rounded-t-xl border-x border-t border-[#D8D8D8]"
          : "rounded-xl border border-[#D8D8D8]"
      }`}
    >
      <span>{displaySortName}</span>

      <span
        className={`h-5 w-5 transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        <img
          src={"/Assets/sharp-arrow-drop-down.svg"}
          alt="dropdown-arrow"
          className={clsx(
            "h-20 w-20 transition-transform duration-200",
            isOpen ? "rotate-180" : ""
          )}
        />
      </span>
    </div>

    {isOpen && (
      <div className="absolute top-full z-[40] -mt-px w-full rounded-b-xl border-x border-b border-[#D8D8D8] bg-white shadow-lg">
        {sortCategories.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setSortBy(item.handle);
              setVisibleItems(12);
              setIsOpen(false);
            }}
            className={`cursor-pointer px-4 py-3 text-[#1E1E1E] transition-all hover:bg-[#FFF4EE] ${
              sortBy === item.handle
                ? "bg-[#FFF4EE] text-[#AF431D]"
                : "text-[#333]"
            }`}
          >
            {item.label}
          </div>
        ))}
      </div>
    )}
  </div>
)}
      </div>

        {/* Mobile Categories */}
        <div className="no-scrollbar mb-8 flex gap-3 overflow-x-auto md:hidden">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleItems(12);
              }}
              className={`rounded-[8px] border border-[#D0622354] px-4 py-2 text-[12px] whitespace-nowrap text-[#751E00] uppercase ${
                selectedCategory === cat
                  ? "bg-[#751E00] text-white"
                  : "bg-[#FFF6EC] text-[#751E00]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredData.length === 0 ? (
          <div className="py-14 text-center">
            <span>No Data Found</span>
          </div>
        ) : (
          <>
            <div className="hidden auto-rows-fr grid-cols-3 gap-6 md:grid xl:grid-cols-4">
              {(filteredData.length > 12 ? paginatedData : filteredData).map(
                (item, index) => (
                  <Link
                    key={index}
                    href={`/Blog/${item.blog}/${item.handle}`}
                    className="block h-full"
                  >
                    <div className="h-full">
                      <BlogDetailCard data={item} activeTab={activeTab} />
                    </div>
                  </Link>
                )
              )}
            </div>

            <div className="space-y-4 md:hidden">
              {(filteredData.length > 12 ? paginatedData : filteredData).map(
                (item, index) => (
                  <Link
                    key={index}
                    href={`/Blog/${item.blog}/${item.handle}`}
                    className="block h-full"
                  >
                    <BlogDetailCard
                      data={item}
                      activeTab={activeTab}
                      isLayout="horizontal"
                      badgeclassName=" bg-[#FFF6EC]! md:bg-[#FFE5C7]! "
                    />
                  </Link>
                )
              )}
            </div>

            {/* See More / Show Less */}
            {filteredData.length > 12 && (
              <div className="mt-10 flex justify-center">
                {!isAllVisible ? (
                  <button
                    onClick={() => setVisibleItems((prev) => prev + 12)}
                    className="px-6 py-3 text-black underline underline-offset-[20%]"
                  >
                    Show More
                  </button>
                ) : (
                  <button
                    onClick={() => setVisibleItems(12)}
                    className="px-6 py-3 text-black underline underline-offset-[20%]"
                  >
                    Show Less
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
  );
}
