import client from "@/query/client";
import { NEWSLETTER } from "@/query/query";

export const newsletter = async () => {
  try {
    const response = await client.query({
      query: NEWSLETTER,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING NEWS LETTER ::", error);
  }
};
