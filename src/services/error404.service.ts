import client from "@/query/client";
import { ERROR_404_QUERY } from "@/query/query";

export const get404PageData = async () => {
  try {
    const response = await client.query({
      query: ERROR_404_QUERY,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: { cache: "no-store" },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR FETCHING 404 PAGE", error);
    return null;
  }
};
