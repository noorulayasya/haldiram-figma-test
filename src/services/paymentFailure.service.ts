import client from "@/query/client";
import { GET_PAYMENT_FAILED_PAGE } from "@/query/query";

export const getPaymentFailedPage = async () => {
  try {
    const response = await client.query({
      query: GET_PAYMENT_FAILED_PAGE,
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
