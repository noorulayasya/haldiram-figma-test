import client from "@/query/client";
import { REGISTER_CONTENT } from "@/query/query";

export const resgisterContent = async () => {
  try {
    const response = await client.query({
      query: REGISTER_CONTENT,
      fetchPolicy: "no-cache",
      context: {
        fetchOption: {
          catch: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING REGISTER CONTENT ::", error);
  }
};
