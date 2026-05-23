import client from "@/query/client";
import { CARTS_RECOMMENDED_PRODUCTS } from "@/query/query";
import { extractPercentage } from "@/utils/common.utils";
import { mapDirectVariantsWithGST } from "@/utils/convertPriceOfProducts";

export const cartRecommendedProducts = async (productId: any) => {
  try {
    const response = await client.query({
      query: CARTS_RECOMMENDED_PRODUCTS,
      variables: {
        productId: productId,
      },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const products = response?.data?.productRecommendations ?? [];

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

    response.data.productRecommendations = processedProducts;

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING CART RECOMMENDED PRODUCTS ::", error);
  }
};
