"use client";

import { useState } from "react";
import FeatureCard from "@/components/HamperCard/HamperCard";

interface Card {
  title: string;
  image: string;
  href: string;
  isFeatured?: boolean;
}

interface Tab {
  id: string;
  title: string;
  cards: Card[];
}

interface MegaMenuProps {
  tabs: Tab[];
  isOpen: boolean;
}

export default function MegaMenu({ tabs, isOpen }: MegaMenuProps) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <div
      className={`fixed z-50 max-w-337.25 -translate-x-[35px] rounded-b-xl border border-t-0 border-gray-200 bg-white shadow-xl transition-all duration-300 ease-out lg:w-[90%] xl:w-[80%] 2xl:w-[75%] ${
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="flex w-full gap-2.25">
        {/* LEFT SIDE TABS */}
        <div className="max-w-63.25 md:w-full">
          <div className="md:pt-8 md:pb-7.5 md:pl-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full cursor-pointer text-left font-medium text-[#1E1E1E] md:flex md:items-center md:justify-between md:gap-2 md:border-b md:border-[#DBDBDB] md:px-1 md:py-4 md:text-[16px] md:leading-[132%] md:tracking-[0.08em] md:text-[#1E1E1E] ${activeTab === tab.id ? "text-primary font-semibold" : "text-gray-600"}`}
              >
                {tab.title}
                <span className="h-4 w-4">
                  <img
                    className="h-full w-full object-contain"
                    src="/Assets/Right_Arrow.svg"
                    alt=""
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="w-full overflow-hidden md:pt-6 md:pb-[0.29px]">
          {activeContent?.cards && activeContent?.cards?.length > 0 ? (
            <div className="grid max-h-125 w-full grid-cols-4 gap-4 overflow-y-auto bg-[#FFF8F0] md:rounded-br-xl md:rounded-bl-xl md:px-6 md:pt-6 md:pb-6">
              {activeContent?.cards.map((card, index) => {
                const isSeeAllHampers =
                  card.title?.toLowerCase().replace(/\s+/g, "-") ===
                  "see-all-hampers";

                return (
                  <div key={index}>
                    <FeatureCard
                      headingClasses="text-[16px]/4!"
                      imageClasses="aspect-239/212!"
                      contentClasses="md:max-w-[239.05px] md:w-full lg:max-w-[239.05px] lg:w-full md:border-[1.1px]! md:rounded-[13.25px]!"
                      data={{
                        image: card.image,
                        title: card.title,
                        link: isSeeAllHampers
                          ? `${process.env.NEXT_PUBLIC_SITE_URL}/hampers`
                          : card.href?.replace("undefined", ""),
                        subTitle: "",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-5">No products to show here</div>
          )}
        </div>
      </div>
    </div>
  );
}
