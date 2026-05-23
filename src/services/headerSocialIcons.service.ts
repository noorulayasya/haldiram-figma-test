import client from "@/query/client";
import { HEADER_SOCIAL_ICONS } from "@/query/query";

export const headerSocialIcons = async () => {
  try {
    const response = await client.query({
      query: HEADER_SOCIAL_ICONS,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING HEADER SOCIAL ICONS ::", error);
  }
};
