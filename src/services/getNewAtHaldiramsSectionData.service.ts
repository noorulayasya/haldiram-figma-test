import client from "@/query/client";
import { NEW_AT_HALDIRAMS } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const fetchNewAtHaldiramsSectionData = async () => {
  try {
    const response = await client.query({
      query: NEW_AT_HALDIRAMS,
      fetchPolicy: "no-cache",
      context: { fetchOptions: { cache: "no-store" } },
    });

    const collection = response?.data?.collection;
    if (!collection) return response;

    const products = collection?.products?.nodes ?? [];

    const processedProducts = products.map((product: any) => {
      const gstRate = extractPercentage(product?.gstTaxClass?.value);

      const variantsMapped = mapDirectVariantsWithGST(
        product?.variants?.nodes ?? [],
        gstRate
      );

      return {
        ...product,
        variants: {
          ...product?.variants,
          nodes: variantsMapped,
        },
      };
    });

    collection.products.nodes = processedProducts;
    return response;
  } catch (error) {
    console.error("ERROR IN GETTING NEW AT HALDIRAMS SECTION DATA :", error);
  }
};
