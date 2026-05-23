import client from "@/query/client";
import { OUR_BEST_SELLERS } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const ourBestSellers = async () => {
  try {
    const response = await client.query({
      query: OUR_BEST_SELLERS,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const collection = response?.data?.collection;
    if (!collection) return response.data;

    const products = collection.products?.nodes ?? [];

    const processedProducts = products.map((product: any) => {
      const gstRate = extractPercentage(product.gstTaxClass?.value);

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
    console.error("ERROR IN GETTING BEST SELLERS CONTENT ::", error);
  }
};
