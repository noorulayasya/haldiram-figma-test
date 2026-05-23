import client from "@/query/client";
import { FOOTER_CONTENT } from "@/query/query";

export const footercontent = async () => {
  try {
    const response = await client.query({
      query: FOOTER_CONTENT,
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
