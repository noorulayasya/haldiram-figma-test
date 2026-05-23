import client from "@/query/client";
import { PLP_QUERY } from "@/query/query";

export const fetchPLP = async (
  handle: string,
  after: string | null = null,
  sortKey: string = "BEST_SELLING",
  reverse: boolean = false
) => {
  try {
    return await client.query({
      query: PLP_QUERY,
      variables: {
        handle,
        first: 12,
        after,
        sortKey,
        reverse,
        filters: [],
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });
  } catch (error) {
    console.error("ERROR IN GETTING PLP DATA ::", error);
    return null;
  }
};
