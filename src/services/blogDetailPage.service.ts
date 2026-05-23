import client from "@/query/client";
import { GET_BLOG_DETAILS_PAGE_CONTENT } from "@/query/query";

export const getBlogDetailsPageContent = async ({
  blogHandle,
  articleHandle,
}) => {
  try {
    const { data } = await client.query({
      query: GET_BLOG_DETAILS_PAGE_CONTENT,
      variables: {
        blogHandle,
        articleHandle,
      },
      fetchPolicy: "no-cache", // optional
    });

    return data?.blog?.articleByHandle || null;
  } catch (error) {
    console.error("Error fetching blog details:", error);
    throw error;
  }
};
