"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import IconCard from "@/components/Card/IconCard";
import FeatureCard from "@/components/HamperCard/HamperCard";
import Tabs from "@/components/GenericTabs/GenericTabs";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { mapHamperCards, mapHamperTabs } from "@/utils/hamperMapper";
import { hamperList } from "@/services/hamperlist.service";
import { notFound } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { toSlug } from "@/utils/common.utils";

const fromSlug = (slug: string) => slug.toLowerCase().trim().replace(/-/g, " ");

export default function Page() {
  const [hamperTab, setHamperTab] = useState<any[]>([]);
  const [giftingData, setGiftingData] = useState<any[]>([]);
  const [hasError, setHasError] = useState(false);

  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab"); // e.g. "curated-hampers"
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      try {
        const data = await hamperList();

        if (
          !data ||
          !data?.hamperTabs?.nodes?.length ||
          !data?.hamperCards?.nodes?.length
        ) {
          setHasError(true);
          return;
        }

        const mappedTabs = mapHamperTabs(data.hamperTabs.nodes);
        const mappedCards = mapHamperCards(data.hamperCards.nodes);

        setHamperTab(mappedTabs);
        setGiftingData(mappedCards);
      } catch (err) {
        setHasError(true);
      }
    }

    loadData();
  }, []);

  const activeHamperId = useMemo(() => {
    if (!hamperTab.length) return "";

    if (tabParam) {
      const matched = hamperTab.find(
        (tab) => tab.label.toLowerCase().trim() === fromSlug(tabParam)
      );
      if (matched) return matched.id;
    }

    // Fallback to first tab
    return hamperTab[0].id;
  }, [hamperTab, tabParam]);

  const filteredData = giftingData.filter(
    (item) => item.hamperCategory === activeHamperId
  );

  if (hasError) return notFound();

  const hamperTabs = hamperTab.map((tab) => ({
    id: tab.id,
    trigger: (
      <IconCard
        data={tab}
        isActive={activeHamperId === tab.id}
        onClick={() => {
          router.push(`?tab=${toSlug(tab.label)}`, { scroll: false });
        }}
        hasOutline
        showUnderline
        outlineColor="#AF431D"
        borderWidth="2"
        size="large"
        extraTitleClass="text-[15px]! md:text-[13px]! lg:text-[13px]! tracking-[12%] leading-[136%] font-normal pb-3! md:pb-[10.64px]! lg:pb-[10.64px]!"
        customSize="w-[92px] h-[92px] md:w-[98px] lg:w-[98px] md:h-[98px] lg:h-[98px]"
      />
    ),
    content: null,
  }));

  return (
    <div className="w-full">
      <div className="hidden bg-[#FFF6EC] px-30 pt-4.5 lg:block">
        <div className="max-width-container">
          <Breadcrumb />
        </div>
      </div>
      <div className="bg-[#FFF6EC]">
        <Tabs
          items={hamperTabs}
          containerClassName="
            flex gap-[33px] md:gap-[35.29px] lg:gap-[35.29px] overflow-x-auto no-scrollbar
            px-8 py-3 sm:justify-center
          "
          contentClassName="mt-0"
        />
      </div>

      <div className="mx-4 mt-8 mb-6 bg-white lg:hidden">
        <Breadcrumb />
      </div>

      <div className="max-width-container mx-4 mb-14 grid grid-cols-2 gap-4 md:mt-10 md:mb-18 md:grid-cols-3 md:gap-5 lg:mx-30 lg:mt-10 lg:mb-18 lg:grid-cols-4 lg:gap-5">
        {filteredData.map((item) => (
          <FeatureCard
            key={item.id}
            TitleClass="md:p-4.5 lg:p-4.5"
            contentClasses="border border-[#D0622354]! md:rounded-[20.63px]! lg:rounded-[20.63px]! md:border-[1.72px]"
            data={{
              title: item.title,
              subTitle: item.description,
              badge: item.badgeText,
              image: item.image,
              link: item.handle ? `/collection/${item.handle}` : "#",
            }}
          />
        ))}
      </div>
    </div>
  );
}
