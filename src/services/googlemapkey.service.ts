import client from "@/query/client";
import { GOOGLE_MAP_API_KEY } from "@/query/query";

export const googleMapApiKey = async () => {
  try {
    const response = await client.query({
      query: GOOGLE_MAP_API_KEY,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response?.data?.shop?.metafield?.value;
  } catch (error) {
    console.error("ERROR IN GETTING GOOGLE MAP API KEY ::", error);
  }
};
