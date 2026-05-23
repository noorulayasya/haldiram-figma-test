import { SortValue } from "@/types/types";

export const getSortParams = (value: SortValue) => {
  switch (value) {
    case "PRICE_ASC":
      return { sortKey: "PRICE", reverse: false };

    case "PRICE_DESC":
      return { sortKey: "PRICE", reverse: true };

    case "BEST":
      return { sortKey: "BEST_SELLING", reverse: false };

    case "NEW":
      return { sortKey: "CREATED", reverse: true };

    default:
      return {};
  }
};
