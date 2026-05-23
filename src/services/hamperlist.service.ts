import client from "@/query/client";
import { HAMPERLIST_PAGE } from "@/query/query";

export const hamperList = async () => {
  try {
    const response = await client.query({
      query: HAMPERLIST_PAGE,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING HAMPER DATA ::", error);
    return null;
  }
};
