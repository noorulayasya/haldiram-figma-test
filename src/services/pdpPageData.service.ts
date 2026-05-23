import client from "@/query/client";
import { PDP_PAGE_DATA } from "@/query/query";

export const fetchPdpPageData = async (handle: string) => {
  try {
    const response = await client.query<any>({
      query: PDP_PAGE_DATA,
      variables: { handle },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const payload = response?.data as any;
    if (!payload) return null;

    return {
      productTabsData: {
        data: {
          product: payload.productTabs,
        },
      },
      sectionData: {
        data: {
          productByHandle: payload.productByHandle,
        },
      },
      productMetafields: {
        data: {
          productByHandle: payload.productByHandle,
          shop: payload.shop,
          cardTypes: payload.cardTypes,
          poojaThaliList: payload.poojaThaliList,
        },
      },
    };
  } catch (error) {
    console.error("ERROR IN FETCHING PDP PAGE DATA ::", error);
    return null;
  }
};
