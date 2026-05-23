import client from "@/query/client";
import { PDP_SECTIONS_DATA } from "@/query/query";
import { mapVariantsWithGST } from "@/utils/convertPriceInPDP";
import { extractPercentage } from "@/utils/common.utils";

export const fetchpdpSectionData = async (handle: string) => {
  try {
    const response = await client.query({
      query: PDP_SECTIONS_DATA,
      variables: { handle },
      fetchPolicy: "cache-first",
    });

    const product = response?.data?.productByHandle;
    if (!product) return response;

    // Extract GST rate from metafield
    const gstRate = extractPercentage(product.gstTaxClass?.value);

    // Map variants with GST
    const variantsMapped = mapVariantsWithGST(product.variants.edges, gstRate);

    const updatedProduct = {
      ...product,
      variants: {
        ...product.variants,
        edges: variantsMapped.map((node) => ({
          node,
          __typename: "ProductVariantEdge",
        })),
      },
    };

    return {
      ...response,
      data: {
        ...response.data,
        productByHandle: updatedProduct,
      },
    };
  } catch (error) {
    console.error("ERROR IN GETTING PDP SECTION DATA :", error);
  }
};
