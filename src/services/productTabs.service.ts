import client from "@/query/client";
import { PRODUCTS_TABS } from "@/query/query";

export const fetchProductTabs = async (handle: string) => {
  try {
    const response = await client.query({
      query: PRODUCTS_TABS,
      variables: {
        handle,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response;
  } catch (error) {
    console.error("ERROR IN GETTING PRODUCT TABS ::", error);
  }
};
