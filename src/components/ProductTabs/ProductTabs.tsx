"use client";

import { useEffect, useState } from "react";
import { TabType } from "@/types/types";

const PDP_NAV_CHANGE: Record<string, TabType> = {
  details: "DETAILS",
  itemsIncluded: "ITEMS INCLUDED",
  delivery: "DELIVERY",
  productDescription: "DESCRIPTION",
};

export default function ProductTabs({ product_tab_data, id }: any) {
  const [activeTab, setActiveTab] = useState<TabType>("DESCRIPTION");

  const details = product_tab_data?.details ?? [];
  const itemsIncluded = product_tab_data?.itemsIncluded ?? [];
  const delivery = product_tab_data?.delivery ?? [];

  const descriptionHtml =
    product_tab_data?.descriptionHtml ||
    product_tab_data?.description?.text ||
    "";
  const hasDescription =
    typeof descriptionHtml === "string" &&
    descriptionHtml.replace(/<[^>]*>/g, "").trim().length > 0;

  const hasDetails = details.length > 0;
  const hasItemsIncluded = itemsIncluded.length > 0;
  const hasDelivery = delivery.length > 0;

  if (!hasDescription && !hasDetails && !hasItemsIncluded && !hasDelivery)
    return null;

  const allTabs: TabType[] = [
    "DESCRIPTION",
    "DETAILS",
    "ITEMS INCLUDED",
    "DELIVERY",
  ];

  const tabs = allTabs.filter(
    (tab): tab is TabType =>
      (tab === "DESCRIPTION" && hasDescription) ||
      (tab === "DETAILS" && hasDetails) ||
      (tab === "ITEMS INCLUDED" && hasItemsIncluded) ||
      (tab === "DELIVERY" && hasDelivery)
  );

  useEffect(() => {
    const EventHandle = (e: Event) => {
      const { sectionId } = (e as CustomEvent).detail;

      const targetTab = PDP_NAV_CHANGE[sectionId] || "DESCRIPTION";

      if (targetTab && tabs.includes(targetTab)) {
        setActiveTab(targetTab);
      }
    };

    window.addEventListener("pdp-nav-change", EventHandle);
    return () => {
      window.removeEventListener("pdp-nav-change", EventHandle);
    };
  }, [tabs]);

  useEffect(() => {
    if (!tabs.includes(activeTab)) {
      setActiveTab(tabs[0]);
    }
  }, [tabs, activeTab]);

  return (
    <div className="w-full overflow-hidden rounded-lg max-md:bg-[#FFF6EC]">
      {/* Tab Navigation */}
      <div className="flex flex-col gap-8 px-3.5 py-5 md:max-w-125 md:px-3 lg:bg-white lg:py-4.75">
        <div className="flex w-full gap-6 overflow-x-auto md:gap-6 xl:gap-15">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`no-scrollbar relative shrink-0 cursor-pointer px-1 py-1.5 text-[13px]/4.5 font-bold tracking-wider transition-all md:text-[15px] ${
                activeTab === tab ? "text-default" : "text-[#1E1E1E]"
              }`}
            >
              {tab === "ITEMS INCLUDED"
                ? `ITEMS INCLUDED(${itemsIncluded.length})`
                : tab}

              {activeTab === tab ? (
                <div className="bg-default absolute bottom-0 left-0 h-0.5 w-full" />
              ) : (
                <div className="absolute bottom-0 left-0 h-0.5 w-full bg-[#FFEBD3]" />
              )}
            </button>
          ))}
        </div>

        <div className="px-4 py-2 md:px-0 md:py-0">
          {activeTab === "DETAILS" && hasDetails && (
            <DetailsView product_tab_data={product_tab_data} />
          )}
          {activeTab === "ITEMS INCLUDED" && hasItemsIncluded && (
            <ItemsIncludedView product_tab_data={product_tab_data} />
          )}
          {activeTab === "DELIVERY" && hasDelivery && (
            <DeliveryView product_tab_data={product_tab_data} />
          )}
          {activeTab === "DESCRIPTION" && hasDescription && (
            <DescriptionView description={descriptionHtml} />
          )}
        </div>
      </div>
    </div>
  );
}

function DetailsView({ product_tab_data }: any) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-4">
      {product_tab_data.details.map((item, idx) => (
        <div key={idx} className="space-y-1">
          <p className="text-xs font-medium text-[#1E1E1E] md:text-[16px]">
            {item.label}
          </p>
          <p className="text-sm/4.5 text-[#1E1E1E]/63 md:text-[16px]">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

function ItemsIncludedView({ product_tab_data }: any) {
  return (
    <div className="grid grid-cols-4 gap-x-2 gap-y-8">
      {product_tab_data.itemsIncluded.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function DeliveryView({ product_tab_data }: any) {
  const { delivery } = product_tab_data;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          {delivery.map((item, idx) => {
            if (item?.packing === "Packing") {
              return (
                <div key={idx}>
                  <p className="text-xs font-medium text-[#1E1E1E] md:text-[16px]">
                    {item.packing}
                  </p>
                  <p className="text-sm/4.5 text-[#1E1E1E]/63 md:text-[16px]">
                    {item.description}
                  </p>
                </div>
              );
            }
          })}
        </div>

        <div className="space-y-1">
          {delivery.map((items, idx) => {
            if (items.packing === "Quick delivery") {
              return (
                <div key={idx}>
                  <p className="text-xs font-medium text-[#1E1E1E] md:text-[16px]">
                    {items.packing}
                  </p>
                  <p className="text-sm/4.5 text-[#1E1E1E]/63 md:text-[16px]">
                    {items.description}{" "}
                    <span className="font-bold text-[#B35638] underline">
                      ({delivery.pincode})
                    </span>
                  </p>
                </div>
              );
            }
          })}
        </div>
      </div>

      <div className="space-y-1">
        {delivery.map((items, idx) => {
          if (items.packing === "Availibility") {
            return (
              <div key={idx}>
                <p className="text-xs font-medium text-[#1E1E1E] md:text-[16px]">
                  {items.packing}
                </p>
                <p className="text-sm text-gray-500 md:text-[16px]">
                  {items.description}
                </p>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}

function DescriptionView({ description }: { description: string }) {
  return (
    <div
      className="text-sm/5 text-[#1E1E1E]/80 md:text-[16px]"
      dangerouslySetInnerHTML={{ __html: description }}
    />
  );
}

function ItemCard({ item }: any) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-2 h-16 w-16 overflow-hidden rounded-full md:h-27 md:w-27">
        {/* Skeleton / Pulse */}
        {!loaded && (
          <div className="absolute inset-0 h-full w-full animate-pulse bg-gray-200" />
        )}

        {/* Image */}
        <img
          src={item.imageUrl || "/images/fallback-img.jpg"}
          alt={item.name}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`h-full w-full rounded-full object-cover`}
        />
      </div>

      <p className="text-[10px] font-bold text-gray-800 uppercase md:text-[16px] md:leading-[1.32] md:font-medium">
        {item.name}
      </p>

      {item.weight && (
        <p className="text-[10px] text-gray-500 md:text-[16px] md:leading-[1.32]">
          ({item.weight})
        </p>
      )}
    </div>
  );
}
