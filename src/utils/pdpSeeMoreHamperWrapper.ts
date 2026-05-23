export default function transformPdpSeeMoreProducts(input: any) {
  if (!input?.data?.product?.collections?.nodes) return [];
  const currentProductId = input.data.product.id;
  const seenProducts = new Set<string>();

  const PRODUCTS_DATA = input.data.product.collections.nodes.flatMap(
    (collection: any) =>
      collection.products.nodes
        .filter((product: any) => product.id !== currentProductId)
        .filter((product: any) => {
          if (seenProducts.has(product.id)) return false;
          seenProducts.add(product.id);
          return true;
        })
        .map((product: any) => {
          const variants = product?.variants?.nodes ?? [];

          const availableForSale = variants.some(
            (v: any) => v.availableForSale === true && v.quantityAvailable > 0
          );

          const mappedVariants = variants.map((variant: any) => {
            const variantImages =
              variant?.metafield?.references?.edges
                ?.map((edge: any) => ({
                  url: edge.node?.image?.url,
                  altText: edge.node?.image?.altText || null,
                }))
                .filter((img: any) => img.url) || [];

            return {
              id: variant?.id,
              title: variant?.title ?? "Default Title",
              pack: variant?.title ?? "Default Title",
              price: Number(variant?.price?.amount ?? 0),
              quantityAvailable: variant?.quantityAvailable,
              images: variantImages,
              compareAtPrice: Number(
                variant?.compareAtPrice?.amount ??
                  product?.compareAtPriceRange?.minVariantPrice?.amount ??
                  0
              ),
              availableForSale:
                variant?.availableForSale === true &&
                variant?.quantityAvailable > 0,
            };
          });

          return {
            id: product?.id,
            name: product?.title ?? "",
            handle: product?.handle ?? "",
            price: Number(product?.priceRange?.minVariantPrice?.amount ?? 0),
            originalPrice: Number(
              product?.compareAtPriceRange?.minVariantPrice?.amount ?? 0
            ),
            currency:
              product?.priceRange?.minVariantPrice?.currencyCode ?? "INR",
            image: product?.featuredImage?.url ?? "",
            availableForSale,
            collectionHandle: product?.collections?.nodes?.[0]?.handle ?? "",
            variants: mappedVariants,
            includedItems:
              product?.items_included_tab?.references?.nodes?.map((i: any) => ({
                id: i.id,
                title: i.title?.value,
                weight: i.weight?.value,
                icon: i.icon?.reference?.image?.url || null,
              })) || [],
          };
        })
  );

  return PRODUCTS_DATA;
}
