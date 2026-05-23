"use client";
import { useState } from "react";
import { ReadMoreTextDataType } from "@/types/types";
import { truncateStringData } from "@/utils/truncate.util";

const ReadMoreText = ({
  text = "",
  limit = 100,
  btnTitle,
  textClassName = "",
  buttonClassName = "",
  parentClassName = "",
}: ReadMoreTextDataType) => {
  if (!text) return null;
  const [expanded, setExpanded] = useState(false);
  const safeText = typeof text === "string" ? text : "";
  const isTruncated = typeof limit === "number" && safeText.length > limit;

  const displayText =
    expanded || !isTruncated ? safeText : truncateStringData(safeText, limit);

  return (
    <div className={`pb-2 text-gray-600 md:mb-1.5 md:py-4 ${parentClassName} `}>
      <p className={textClassName}>{displayText}</p>

      {isTruncated && (
        <button
          onClick={() => setExpanded((prev) => !prev)}
          className={`mt-1 cursor-pointer underline ${buttonClassName}`}
        >
          {expanded ? "Read less" : (btnTitle ?? "Read more")}
        </button>
      )}
    </div>
  );
};

export default ReadMoreText;
