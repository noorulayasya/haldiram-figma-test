import client from "@/query/client";
import { FOOTER_MENU } from "@/query/query";

export const footermenu = async () => {
  try {
    const response = await client.query({
      query: FOOTER_MENU,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING FOOTER CONTENT ::", error);
  }
};
