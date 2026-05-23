import client from "@/query/client";
import { GLOBAL_PRODUCT_SEARCH } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const headerGlobalSearch = async (searchInput: string) => {
  try {
    const safeInput = searchInput?.trim();
    if (!safeInput) return [];

    const escapedInput = safeInput.replace(/[*:"\\]/g, "");

    const response = await client.query({
      query: GLOBAL_PRODUCT_SEARCH,
      variables: {
        titleSearch: `title:*${escapedInput}*`,
        descSearch: `description:*${escapedInput}*`,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const data = response?.data;

    const titleResults = data?.productsByTitle?.nodes ?? [];
    const descResults = data?.productsByDescription?.nodes ?? [];

    const combined = [...titleResults, ...descResults];

    const uniqueProducts = Array.from(
      new Map(
        combined.filter((item) => item?.id).map((item) => [item.id, item])
      ).values()
    );

    function rankProducts(products: any[], searchInput: string) {
      const query = searchInput?.toLowerCase().trim();
      if (!query) return [];

      const queryWords = query.split(/\s+/).filter(Boolean);

      return products
        .map((product) => {
          const title = product?.title?.toLowerCase() || "";
          const titleWords = title.split(/\s+/);

          let score = 0;

          // 1. exact match
          if (title === query) {
            score += 100;
          }

          // 2. starts with full query
          else if (title.startsWith(query)) {
            score += 90;
          }

          // 3. full phrase anywhere
          else if (title.includes(query)) {
            score += 75;
          }

          // 4. all words match (any order)
          else {
            const matchCount = queryWords.filter((word) =>
              titleWords.some((t) => t === word || t.startsWith(word))
            ).length;

            if (matchCount === queryWords.length) {
              score += 60;
            }

            // 5. partial word match (normalized)
            else if (matchCount > 0) {
              const normalizedScore = matchCount / queryWords.length;
              score += normalizedScore * 50; // max ~50
            }

            // 6. weak fallback (very loose)
            else {
              const looseMatch = queryWords.filter((word) =>
                title.includes(word)
              ).length;

              score += Math.min(looseMatch * 5, 20);
            }
          }

          return { ...product, score };
        })
        .sort((a, b) => b.score - a.score);
    }

    const rankedProducts = rankProducts(uniqueProducts, safeInput);

    const processedProducts = rankedProducts.map((product: any) => {
      const gstValue = product?.gstTaxClass?.value || "0%";
      const gstRate = extractPercentage(gstValue);

      const variantNodes = Array.isArray(product?.variants?.nodes)
        ? product.variants.nodes
        : [];

      const variantsMapped = mapDirectVariantsWithGST(variantNodes, gstRate);

      return {
        ...product,
        variants: {
          ...product?.variants,
          nodes: variantsMapped,
        },
      };
    });

    return processedProducts.slice(0, 16);
  } catch (error) {
    console.error("ERROR IN GETTING GLOBAL PRODUCT SEARCH RESULTS ::", error);
    return [];
  }
};
