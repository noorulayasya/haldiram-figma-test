import client from "@/query/client";
import { ACTIVATE_PAGE_CONTENT } from "@/query/query";

export const activeAccount = async () => {
  try {
    const response = await client.query({
      query: ACTIVATE_PAGE_CONTENT,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING BEST SELLERS CONTENT ::", error);
  }
};
