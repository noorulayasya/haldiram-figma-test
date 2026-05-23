import client from "@/query/client";
import { GET_PRODUCTS_CATEGORY_QUERY } from "@/query/query";

interface ProductCategoryResponse {
  metaobjects: {
    nodes: any[];
  };
}

type CategoryType = "home" | "plp" | "readyMade" | "all";

export const fetchProductCategories = async (
  type: CategoryType = "all"
): Promise<any[]> => {
  try {
    const response = await client.query<ProductCategoryResponse>({
      query: GET_PRODUCTS_CATEGORY_QUERY,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: { cache: "no-store" },
      },
    });

    let nodes = response?.data?.metaobjects?.nodes ?? [];

    /* ---------------- FILTER ---------------- */

    if (type === "home") {
      nodes = nodes.filter((n) => n.showHome?.value === "true");
    }

    if (type === "plp") {
      nodes = nodes.filter((n) => n.showPlp?.value === "true");
    }

    if (type === "readyMade") {
      nodes = nodes.filter((n) => n.showReadyMade?.value === "true");
    }

    /* ---------------- SORT ---------------- */

    nodes = nodes.sort(
      (a, b) => Number(a.order?.value ?? 999) - Number(b.order?.value ?? 999)
    );

    return nodes;
  } catch (error) {
    console.error("ERROR IN GETTING PRODUCT CATEGORIES :", error);
    return [];
  }
};
