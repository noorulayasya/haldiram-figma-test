import client from "@/query/client";
import { FAVICON } from "@/query/query";

export const brandlogo = async () => {
  try {
    const response = await client.query({
      query: FAVICON,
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
