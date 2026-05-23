import { Announcement, AnnouncementsData, Highlight } from "@/types/types";

const mapAnnouncementParts = (message: string): Highlight[] => {
  try {
    const parsedMessage = JSON.parse(message ?? "{}");

    return (
      parsedMessage?.children?.[0]?.children?.map((child: any): Highlight => {
        // LINK node
        if (child?.type === "link") {
          const linkText =
            child?.children?.map((c: any) => c?.value ?? "").join("") ?? "";

          return {
            text: linkText,
            url: child?.url,
            isLink: true,
            target: child?.target,
          };
        }

        // TEXT node
        return {
          text: child?.value ?? "",
          ...(child?.bold ? { highlight: true } : {}),
        };
      }) ?? []
    );
  } catch (error) {
    console.error("Invalid message JSON:", error);
    return [];
  }
};

export const mapAnnouncementsByPlacement = (
  apiResponse: any,
  placement: "pdp" | "homepage" | "header"
): AnnouncementsData => {
  const nodes = apiResponse?.metaobjects?.nodes ?? [];

  const filteredNodes = nodes.filter(
    (node: any) => node?.placement?.value?.trim().toLowerCase() === placement
  );

  const announcements: Announcement[] = filteredNodes.map(
    (node: any, index: number) => ({
      id: index + 1,
      parts: mapAnnouncementParts(node?.message?.value),
    })
  );

  return {
    announcements,
    supportEmail: undefined,
    contactUrl: undefined,
    contact: null,
  };
};
