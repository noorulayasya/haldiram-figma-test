//@ts-nocheck

import client from "@/query/client";
import { TRACK_YOUR_ORDER } from "@/query/query";

export const trackYourOrder = async () => {
  try {
    const response = await client.query({
      query: TRACK_YOUR_ORDER,
      variables: { handle: "track-your-order" },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING TRACK ORDER CONTENT ::", error);
  }
};
