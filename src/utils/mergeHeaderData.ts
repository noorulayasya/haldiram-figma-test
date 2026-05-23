import { ShopifyMetaobjectResponse } from "@/types/types";
import { formatRTEMessage } from "./formatRTE";

export interface AnnouncementsData {
  announcements: {
    id: number;
    parts: {
      text: string;
      highlight?: boolean;
    }[];
  }[];
  contact: {
    [key: string]: string | { url: string; alt?: string };
  } | null;
}

export function mergeHeaderAPIResponse({
  contactResponse,
  announcementResponse,
}: {
  contactResponse: ShopifyMetaobjectResponse;
  announcementResponse: ShopifyMetaobjectResponse;
}): AnnouncementsData {
  /* -------------------- CONTACT -------------------- */

  const contactNode = contactResponse?.metaobjects?.nodes?.[0];

  const contact = contactNode
    ? {
        email: contactNode.email?.value ?? "",
        email_link: contactNode.email_link?.value ?? "",
        contact: contactNode.contact?.value ?? "",
        contact_link: contactNode.contact_link?.value ?? "",
        icon: contactNode.icon?.reference?.image
          ? {
              url: contactNode.icon.reference.image.url,
              alt: contactNode.icon.reference.image.altText ?? "",
            }
          : undefined,
      }
    : null;

  /* -------------------- ANNOUNCEMENTS -------------------- */

  const announcements =
    announcementResponse?.metaobjects?.nodes
      ?.filter((item) => item.placement?.value === "Header")
      .map((item, index) => {
        const parts = formatRTEMessage(item.message?.value);

        return {
          id: index + 1,
          parts,
        };
      })
      .filter((item) => item.parts.length > 0) || [];

  return {
    announcements,
    contact,
  };
}
