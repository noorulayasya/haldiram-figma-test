import { IconCardData } from "@/types/types";

export const mapMetaobjectsToIconCards = (data: any[]): IconCardData[] => {
  return data.map((item) => ({
    id: item.id,

    label: item.label?.value ?? "",

    imageUrl: item.image?.reference?.image?.url ?? "",

    link: item.collection?.reference?.handle ?? "",

    collectionHandle: item.collection?.reference?.handle ?? "",

    sectionId: item.parent?.reference?.handle ?? "",
  }));
};
