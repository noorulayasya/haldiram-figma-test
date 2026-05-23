import client from "@/query/client";
import { PDP_SECTIONS_PRODUCT_BY_HANDLE_DATA } from "@/query/query";

export const fetchProductMetafieldsByHandle = async (handle: string) => {
  try {
    const response = await client.query({
      query: PDP_SECTIONS_PRODUCT_BY_HANDLE_DATA,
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
    console.error("ERROR IN GETTING PRODUCT METAFIELDS ::", error);
    return null;
  }
};
