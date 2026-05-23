import client from "@/query/client";
import { CONTACT_US } from "@/query/query";

export const getContactUs = async () => {
  try {
    const response = await client.query({
      query: CONTACT_US,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-cache",
        },
      },
    });
    return response.data;
  } catch (error) {
    console.error("error fetching contact page ::", error);
  }
};
