import {
  FooterMenuAPI,
  EmailMetaobjectsResponse,
  EmailMetaobjectNode,
} from "@/types/types";
import { footermenu } from "@/services/footermenu.service";
import { newsletter } from "@/services/newletter.service";
import { footercontent } from "@/services/footercontent.service";
import client from "@/query/client";
import { GET_BRAND_LOGO } from "@/query/query";
import _get from "lodash/get";
import { normalizeFooterMenu, normalizeUrl } from "@/utils/menu.utils";

export type NormalizedFooterData = {
  menu: FooterMenuAPI;
  socialLinks: Array<{ id: string; url?: string }>;
  newsletterNode: EmailMetaobjectNode | null;
  footerDescription: string;
  footerShowHide: boolean;
  brandLogo: {
    url?: string;
    altText?: string;
    width?: number;
    height?: number;
  } | null;
};

export const getNormalizedFooterData =
  async (): Promise<NormalizedFooterData> => {
    try {
      const [footerData, newsletterdata, footerBottom, brandLogoRes] =
        await Promise.all([
          footermenu(),
          newsletter(),
          footercontent(),
          client.query({
            query: GET_BRAND_LOGO,
            fetchPolicy: "no-cache",
          }),
        ]);

      const footerDescription = _get(footerBottom, "footer.text.value", "");
      const footerShowHide = _get(footerBottom, "footer.enabled.value", true);

      const brandLogo = brandLogoRes?.data?.shop?.brand?.logo?.image ?? null;

      // Normalize footer menu URLs
      if (footerData?.menu?.items?.length) {
        footerData.menu.items = normalizeFooterMenu(footerData.menu.items);
      }

      // Normalize social URLs
      const socialLinks =
        footerData?.metaobjects?.nodes?.map((node) => {
          const urlField = node.fields.find((f) => f.key === "url");

          return {
            id: node.id,
            url: urlField?.value ? normalizeUrl(urlField.value) : undefined,
          };
        }) ?? [];

      const newsletterNode: EmailMetaobjectNode | null =
        newsletterdata?.metaobjects?.nodes?.[0] ?? null;

      return {
        menu: footerData,
        socialLinks,
        newsletterNode,
        footerDescription,
        footerShowHide,
        brandLogo,
      };
    } catch (error) {
      console.error("FOOTER DATA ERROR:", error);

      return {
        menu: {} as FooterMenuAPI,
        socialLinks: [],
        newsletterNode: null,
        footerDescription: "",
        footerShowHide: true,
        brandLogo: null,
      };
    }
  };
