import client from "@/query/client";
import { STORE_LOCATOR_CONTENT } from "@/query/query";

export const getStoreLocatorContent = async () => {
  try {
    const res = await client.query({
      query: STORE_LOCATOR_CONTENT,
      fetchPolicy: "no-cache",
    });

    return res?.data?.metaobjects?.nodes?.[0];
  } catch (error) {
    console.error("STORE LOCATOR CONTENT ERROR:", error);
  }
};
