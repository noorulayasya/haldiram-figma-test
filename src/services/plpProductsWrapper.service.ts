import { ProductCard } from "@/types/types";

export const mapProducts = (apiResponse: any): ProductCard[] => {
  const products = apiResponse?.collection?.products?.nodes ?? [];

  return products.map((product: any) => {
    const minPrice = product?.variants?.nodes?.length
      ? Math.min(
          ...product.variants.nodes.map((variant) =>
            Number(variant?.price?.amount ?? Infinity)
          )
        )
      : 0;
    const currency =
      product?.priceRange?.minVariantPrice?.currencyCode ?? "INR";

    const originalPrice = Number(
      product?.compareAtPriceRange?.maxVariantPrice?.amount ?? minPrice
    );

    const variants =
      product?.variants?.nodes?.map((variant: any) => {
        const variantImages =
          variant?.metafield?.references?.edges
            ?.map((edge: any) => ({
              url: edge?.node?.image?.url,
              altText: edge?.node?.image?.altText || null,
            }))
            .filter((img: any) => img?.url) || [];

        return {
          id: variant?.id,
          title: variant?.title,
          pack: variant?.selectedOptions?.[0]?.value || variant?.title,
          quantityAvailable: variant?.quantityAvailable,
          price: Number(variant?.price?.amount ?? 0),
          compareAtPrice: originalPrice,
          images: variantImages,
          availableForSale: variant?.availableForSale ?? false,
        };
      }) ?? [];

    const availableForSale = variants.some(
      (variant: any) => variant?.availableForSale
    );

    return {
      id: product?.id,
      name: product?.title,
      handle: product?.handle,
      price: minPrice,
      originalPrice,
      currency,
      image: product?.featuredImage?.url ?? "",
      altText: product?.featuredImage?.altText ?? null,
      variants,
      availableForSale,
      includedItems:
        product?.items_included_tab?.references?.nodes?.map((i: any) => ({
          id: i?.id,
          title: i?.title?.value,
          weight: i?.weight?.value,
          icon: i?.icon?.reference?.image?.url || null,
        })) || [],
    };
  });
};
