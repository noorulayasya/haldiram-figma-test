import { IconCardData } from "@/types/types";

interface MenuItem {
  title: string;
  url: string;
  resourceId: string | null;
  image?: string;
}

export const mapToIconCardData = (items: MenuItem[]): IconCardData[] => {
  return items.map((item) => {
    const isSeeAllHampers =
      item.title?.toLowerCase().replace(/\s+/g, "-") === "see-all-hampers";

    return {
      id: item.resourceId ?? item.title,
      label: item.title,
      imageUrl: item.image ?? "",
      link: isSeeAllHampers
        ? `${process.env.NEXT_PUBLIC_SITE_URL}/hampers`
        : item.url?.replace("undefined", ""),
      subTitle: "",
      sectionId: item.resourceId ?? undefined,
    };
  });
};
