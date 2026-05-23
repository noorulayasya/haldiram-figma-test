"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Heading from "../Heading/Heading";
import Tabs from "@/components/GenericTabs/GenericTabs";
import SwiperWrapper from "../Slider/SwiperWrapper";
import BlogDetailCard from "../Card/BlogDetailCard";
import Link from "next/link";

interface HaldiramsJournalSectionProps {
  apiData?: any[];
  tabsData?: {
    label: string;
    value: string;
    data: any[];
  }[];
  hideTabs?: boolean;
  changeHeader?: string;

  title?: string;
  storiesLabel?: string;
  recipesLabel?: string;
  seeAllLabel?: string;
  journalLink?: string;
  readNowLabel?: string;
  playVideoLabel?: string;
  description?: string;
  breakpoints?: any;
  seeAllGap?: string;
  linkClass?: string;
  headingClassContainer?: string;
  continueHeading?: string;
}

export default function HaldiramsJournalSection({
  apiData = [],
  tabsData = [],
  hideTabs,
  changeHeader,
  title,
  storiesLabel,
  recipesLabel,
  seeAllLabel,
  journalLink,
  readNowLabel,
  playVideoLabel,
  description,
  breakpoints,
  seeAllGap,
  linkClass,
  headingClassContainer,
  continueHeading,
}: HaldiramsJournalSectionProps) {
  const [prevBtn, setPrevBtn] = useState<HTMLButtonElement | null>(null);
  const [nextBtn, setNextBtn] = useState<HTMLButtonElement | null>(null);

  const validTabs = tabsData.filter((tab) => tab.data && tab.data.length > 0);

  const defaultTab = validTabs?.[0]?.value || "";
  const [activeTab, setActiveTab] = useState(defaultTab);

  const tabItems =
    validTabs.length > 0
      ? validTabs.map((tab) => ({
          id: tab.value,
          trigger: (
            <button
              onClick={() => setActiveTab(tab.value)}
              className="cursor-pointer text-[14.31px] tracking-widest text-[##AF431D] uppercase"
            >
              <div className="relative w-fit">
                {tab.value === "stories"
                  ? storiesLabel || tab.label
                  : tab.value === "our-recipes"
                    ? recipesLabel || tab.label
                    : tab.label}

                <div
                  className={`absolute bottom-0 left-0 h-0.5 w-full transition-all duration-300 ${
                    activeTab === tab.value ? "bg-[#AF431D]" : "bg-[#FFEBD3]"
                  }`}
                />
              </div>
            </button>
          ),

          content: (
            <div>
              <SwiperWrapper
                prevEl={prevBtn}
                nextEl={nextBtn}
                items={tab.data}
                swiperClass=""
                swiperSlideClasses="h-auto! flex"
                renderItem={(item) => (
                  <Link href={`/Blog/${item.blog}/${item.handle}`}>
                    <div className="h-full w-full">
                      <BlogDetailCard
                        data={item}
                        activeTab={activeTab}
                        className="flex h-full flex-col pb-0!"
                        titleContainer="px-4"
                      />
                    </div>
                  </Link>
                )}
                breakpoints={{
                  0: { slidesPerView: 1.2, spaceBetween: 14 },
                  480: { slidesPerView: 1.5, spaceBetween: 14 },
                  768: { slidesPerView: 2.5, spaceBetween: 24 },
                  1024: { slidesPerView: 3, spaceBetween: 24 },
                  1280: { slidesPerView: 3, spaceBetween: 24 },
                  1440: { slidesPerView: 4, spaceBetween: 24 },
                  1920: { slidesPerView: 5, spaceBetween: 24 },
                }}
              />
            </div>
          ),
        }))
      : [];

  return (
    <div className="mb-[72px] bg-white">
      {/* TITLE */}
      <div
        className={`flex items-center justify-between pb-3 ${continueHeading}`}
      >
        <Heading level={2} className="text-[26px] text-[#AF431D] md:text-[3px]">
          {title || changeHeader}
        </Heading>

        <div className="flex items-center gap-3">
          <button
            ref={(node) => setPrevBtn(node)}
            className="cursor-pointer p-2"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            ref={(node) => setNextBtn(node)}
            className="cursor-pointer p-2"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      {hideTabs ? (
        <div className={`${seeAllGap}`}>
          <div className={`px-[16px] ${headingClassContainer}`}>
            <SwiperWrapper
              prevEl={prevBtn}
              nextEl={nextBtn}
              items={apiData}
              swiperClass=""
              swiperSlideClasses="h-auto! flex"
              renderItem={(item) => (
                <div className="h-full w-full">
                  <BlogDetailCard
                    data={item}
                    activeTab=""
                    className="flex h-full flex-col pb-0!"
                    readNowLabel={readNowLabel}
                    playVideoLabel={playVideoLabel}
                    titleContainer="px-4"
                  />
                </div>
              )}
              breakpoints={breakpoints}
            />
          </div>

          {/* SEE ALL */}
          <div>
            <Link
              href={journalLink || `Blog-List?tab=${activeTab}`}
              className={`flex items-center gap-1.5 px-2 font-semibold text-black hover:underline ${linkClass}`}
            >
              {seeAllLabel || "See All"} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          <Tabs
            items={tabItems}
            containerClassName="flex gap-[10px] pb-[32px]"
          />

          <div>
            <Link
              href={journalLink || `Blog-List?tab=${activeTab}`}
              className="flex items-center gap-1.5 px-2 font-semibold text-black hover:underline"
            >
              {seeAllLabel || "See All"} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
