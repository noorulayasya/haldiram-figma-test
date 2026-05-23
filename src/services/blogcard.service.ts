import client from "@/query/client";
import { GET_BLOG_LISTING } from "@/query/query";

export const getBlogListing = async (blogHandle: string) => {
  try {
    const { data } = await client.query({
      query: GET_BLOG_LISTING,
      variables: { blogHandle },
      fetchPolicy: "no-cache",
    });

    return data;
  } catch (error) {
    console.error("SERVICE ERROR:", error);
    return null;
  }
};
