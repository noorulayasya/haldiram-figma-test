"use client";

import { useMemo, useState } from "react";
import Heading from "../Heading/Heading";
import Tabs from "@/components/GenericTabs/GenericTabs";
import FeatureCard from "../HamperCard/HamperCard";
import Button from "../Button/Button";
import { Props } from "@/types/types";
import Link from "next/link";

const GiftWithHaldiramsSection = ({
  showHeading = true,
  tabs,
  giftingCards,
  heading,
}: Props) => {
  const sortedTabs = useMemo(
    () => [...tabs].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)),
    [tabs]
  );
  const [activeId, setActiveId] = useState(sortedTabs?.[0]?.id);
  const activeTab = sortedTabs.find((t) => t.id === activeId);

  /**  ONLY cards for active tab */
  const cardsForActiveTab = useMemo(() => {
    return giftingCards
      .filter((c) => c.tabId === activeId)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  }, [giftingCards, activeId]);

  const firstFourCards = cardsForActiveTab.slice(0, 4);
  const remainingCards = cardsForActiveTab.slice(4);

  /**  dynamic see-all */

  const formatLabel = (str?: string) => {
    if (!str) return "";
    const normalized = str.toLowerCase();
    return normalized.charAt(0).toUpperCase() + normalized.slice(1);
  };
  const label = activeTab?.label ?? "";
  const tabTextConvert = formatLabel(label);

  const seeAllLabel = `See All ${tabTextConvert} Gifting`;

  const seeAllLink = activeTab?.label
    ? `/hampers?tab=${encodeURIComponent(activeTab.label.toLowerCase())}`
    : "#";

  const tabItems = sortedTabs.map((tab) => ({
    id: tab.id,
    trigger: (
      <button
        onClick={() => setActiveId(tab.id)}
        className="relative cursor-pointer px-1 py-2 text-sm tracking-[0.6px] whitespace-nowrap text-[#751E00] uppercase"
      >
        {tab.label}

        <div
          className={`absolute bottom-0 left-0 h-0.5 w-full ${
            activeId === tab.id ? "bg-[#AF431D]" : "bg-[#FFEBD3]"
          }`}
        />
      </button>
    ),

    /** empty because we render content separately */
    content: <div />,
  }));

  return (
    <div>
      <div className="flex items-center justify-between md:px-0">
        {showHeading && (
          <Heading
            level={2}
            className="text-default leading-[1.12] font-medium md:mb-0"
          >
            {heading}
          </Heading>
        )}
        {seeAllLink && (
          <div className="hidden md:flex">
            <Button
              variant="arrowLink"
              href={seeAllLink}
              className="pr-0 text-sm/5"
            >
              {seeAllLabel}
            </Button>
          </div>
        )}
      </div>

      <div className="mb-[72px] flex flex-col gap-8">
        <Tabs
          items={tabItems}
          containerClassName="flex gap-2.5 overflow-x-auto no-scrollbar md:px-0  pt-9 md:pt-5 lg:pt-5"
        />

        {/* ACTIVE TAB CARDS */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:px-0">
          {firstFourCards.map((card) => (
            <FeatureCard
              key={card.id}
              contentClasses="md:rounded-[21px]! max-w-[194px] md:max-w-[372px] w-full"
              imageClasses="md:aspect-[370/331]!"
              TitleClass="md:p-4.5"
              data={{
                title: card.title,
                subTitle: card.subTitle,
                badge: card.badge,
                image: card.imageUrl,
                link: card.collectionHandle
                  ? `/collection/${card.collectionHandle}`
                  : "#",
              }}
            />
          ))}

          {!cardsForActiveTab.length && (
            <p className="col-span-full text-center text-sm text-gray-400">
              No cards configured for this tab
            </p>
          )}
        </div>

        {remainingCards.length > 0 && (
          <div className="no-scrollbar flex gap-3 overflow-x-auto md:gap-[40px]">
            {remainingCards.map((card) => (
              <Link
                href={
                  card.collectionHandle
                    ? `/collection/${card.collectionHandle}`
                    : "#"
                }
                key={card.id}
                className="rounded-xl border border-[#D0622354] bg-white px-4 py-3 text-[16px] font-medium tracking-[0.56px] whitespace-nowrap text-[#AF431D] md:px-[42px] md:py-[18px] md:text-[24px]/4 md:tracking-[0.96px] md:text-[#751E00]"
              >
                {card.title}
              </Link>
            ))}
          </div>
        )}

        {seeAllLink && (
          <div className="flex md:hidden">
            <Button
              variant="arrowLink"
              href={seeAllLink}
              className="pr-0 text-sm/5"
            >
              {seeAllLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiftWithHaldiramsSection;
