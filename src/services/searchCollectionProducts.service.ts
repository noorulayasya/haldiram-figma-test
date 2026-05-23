import client from "@/query/client";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";
import { GET_COLLECTION_PRODUCTS } from "@/query/query";

export const searchCollectionProducts = async (handle?: string) => {
  if (!handle) return null;

  const res = await client.query({
    query: GET_COLLECTION_PRODUCTS,
    variables: { handle },
    fetchPolicy: "no-cache",
  });

  const products = res?.data?.collection?.products?.nodes ?? [];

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

  return processedProducts;
};
