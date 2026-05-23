import client from "@/query/client";
import { SEARCH_BEST_SELLING_HAMPERS } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const searchBestSellingHampers = async () => {
  try {
    const response = await client.query({
      query: SEARCH_BEST_SELLING_HAMPERS,
      fetchPolicy: "no-cache",
      context: { fetchOptions: { cache: "no-store" } },
    });

    const collection = response?.data?.collection;
    if (!collection) return response;

    const products = collection.products?.nodes ?? [];

    const processedProducts = products.map((product: any) => {
      // Extract GST rate from gstTaxClass, if missing returns null
      const gstRate = extractPercentage(product.gstTaxClass?.value);

      // Map variants with GST
      const variantsMapped = mapDirectVariantsWithGST(
        product.variants?.nodes ?? [],
        gstRate
      );

      return {
        ...product,
        variants: { ...product.variants, nodes: variantsMapped },
      };
    });

    collection.products.nodes = processedProducts;

    return response.data;
  } catch (error) {
    console.error(
      "ERROR IN GETTING SEARCH BEST SELLING HAMPERS CONTENT ::",
      error
    );
  }
};
