import client from "@/query/client";
import { GET_BLOG_SORT_BY_CATEGORIES } from "@/query/query";

export const getBlogSortByCategories = async () => {
  try {
    const response = await client.query({
      query: GET_BLOG_SORT_BY_CATEGORIES,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data?.metaobjects?.nodes || [];

    return data.map((item: any) => ({
      id: item.id,
      handle: item.handle,
      label: item.name?.value || "",
      order: Number(item.order?.value || 0),
    }));
  } catch (error) {
    console.error("SORT CATEGORY ERROR:", error);
    return [];
  }
};
