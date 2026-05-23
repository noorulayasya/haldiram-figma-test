"use client";

import { TabsProps } from "@/types/types";
import { useState } from "react";

export default function Tabs({
  items,
  initialActiveId,
  containerClassName = "flex gap-4 overflow-x-auto",
  contentClassName = "",
}: TabsProps) {
  const [activeTabId, setActiveTabId] = useState(
    initialActiveId || items[0]?.id
  );

  return (
    <div className="w-full">
      {/* Tab Navigation Wrapper */}
      <div className={containerClassName}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTabId(item.id)}
            className="cursor-pointer"
          >
            {item.trigger}
          </div>
        ))}
      </div>

      {/* Active Content Wrapper */}
      <div className={contentClassName}>
        {items.find((item) => item.id === activeTabId)?.content}
      </div>
    </div>
  );
}
