import client from "@/query/client";
import { PDP_SEE_MORE_HAMPERS } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const fetchPdpSeeMoreHampers = async (
  handle: string,
  first: number = 8
) => {
  try {
    const response = await client.query({
      query: PDP_SEE_MORE_HAMPERS,
      variables: {
        handle,
        first,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const product = response?.data?.product;
    if (!product) return response;

    const collections = product.collections?.nodes ?? [];

    const processedCollections = collections.map((collection: any) => {
      const products = collection.products?.nodes ?? [];

      const processedProducts = products.map((product: any) => {
        const gstRate = extractPercentage(product.gstTaxClass?.value);

        const variantsMapped = mapDirectVariantsWithGST(
          product.variants?.nodes ?? [],
          gstRate
        );

        return {
          ...product,
          variants: {
            ...product.variants,
            nodes: variantsMapped,
          },
        };
      });

      return {
        ...collection,
        products: {
          ...collection.products,
          nodes: processedProducts,
        },
      };
    });

    product.collections.nodes = processedCollections;

    return response;
  } catch (error) {
    console.error("ERROR IN GETTING PDP SEE MORE HAMPERS :", error);
    return null;
  }
};
