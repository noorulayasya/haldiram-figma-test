import client from "@/query/client";
import { GIFTING_FEATURE } from "@/query/query";

export const giftingFeatures = async () => {
  try {
    const response = await client.query({
      query: GIFTING_FEATURE,
      fetchPolicy: "no-cache",
    });

    return response?.data?.metaobjects?.nodes ?? [];
  } catch (error) {
    console.error("ERROR IN GETTING GIFTING FEATURES:", error);
    return [];
  }
};
