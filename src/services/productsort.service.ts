import client from "@/query/client";
import { PLP_QUERY } from "@/query/query";
import { PLPVariables } from "@/types/types";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const plp = async (variables: PLPVariables) => {
  const cleanedVariables = {
    ...variables,
    filters: variables?.sortKey ? [] : variables?.filters,
  };

  const response = await client.query({
    query: PLP_QUERY,
    variables: cleanedVariables,
    fetchPolicy: "no-cache",
  });

  const collection = response?.data?.collection;
  if (!collection) return response?.data;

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

  if (collection?.products) {
    collection.products.nodes = processedProducts;
  }

  return response?.data;
};
