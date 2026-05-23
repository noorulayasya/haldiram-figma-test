export const getPlainText = (htmlString: string = ""): string => {
  if (!htmlString) return "";
  return htmlString
    .replace(/<br\s*\/?>/gi, " ") // <br> remove
    .replace(/<\/?[^>]+(>|$)/g, "") // saare HTML tags remove
    .replace(/\n/g, " ") // \n remove
    .replace(/\s+/g, " ") // extra spaces remove
    .trim();
};

export const commonProductsMapper = (
  products: any[],
  options = {
    excludeId: null,
    checkStock: true,
  }
) => {
  if (!Array.isArray(products)) return [];

  const seenIds = new Set();

  return products
    .filter((item) => {
      if (!item?.id) return false;
      if (options.excludeId && item?.id === options.excludeId) return false;
      if (seenIds.has(item?.id)) return false;
      seenIds.add(item?.id);
      return true;
    })
    .map((item) => {
      const variants = item?.variants?.nodes || [];

      const price = Number(item?.priceRange?.minVariantPrice?.amount ?? 0);
      const currency = item?.priceRange?.minVariantPrice?.currencyCode ?? "INR";

      const originalPrice = Math.max(
        0,
        ...variants.map((v: any) => Number(v?.compareAtPrice?.amount ?? 0)),
        Number(item?.compareAtPriceRange?.minVariantPrice?.amount ?? 0),
        price
      );

      const mediaNodes = item?.media?.edges || [];

      const imageMedia = mediaNodes
        .map((edge: any) => edge?.node)
        .filter(
          (node: any) => node?.mediaContentType === "IMAGE" && node?.image?.url
        );

      const productImages =
        imageMedia.map((node: any) => ({
          url: node?.image?.url,
          altText: node?.image?.altText || null,
        })) || [];

      const productFeaturedImage =
        item?.featuredImage || productImages?.[0] || null;

      return {
        id: item?.id,
        name: item?.title || "Untitled Product",
        handle: item?.handle || "",
        price,
        originalPrice,
        currency,
        description: item?.descriptionHtml || "",
        collectionHandle: item?.collections?.nodes?.[0]?.handle,
        shortDescription: item?.shortDescription?.value
          ? getPlainText(item.shortDescription.value)
          : "",
        image: productFeaturedImage?.url || "",
        altText: productFeaturedImage?.altText || null,
        images: productImages,

        availableForSale: variants.some((v: any) =>
          options.checkStock
            ? v?.availableForSale === true && v?.quantityAvailable > 0
            : v?.availableForSale === true
        ),

        variants: variants.map((v: any) => ({
          id: v?.id,
          title: v?.title || "",
          pack: v?.selectedOptions?.[0]?.value || v?.title || "Default",
          quantityAvailable: v?.quantityAvailable ?? 0,
          price: Number(v?.price?.amount ?? 0),
          compareAtPrice: Number(v?.compareAtPrice?.amount ?? originalPrice),
          availableForSale: options.checkStock
            ? v?.availableForSale === true && v?.quantityAvailable > 0
            : v?.availableForSale === true,
          images:
            v?.metafield?.references?.edges
              ?.map((edge: any) => ({
                url: edge?.node?.image?.url,
                altText: edge?.node?.image?.altText || null,
              }))
              .filter((img: any) => img?.url) || [],
        })),

        includedItems:
          item?.items_included_tab?.references?.nodes?.map((i: any) => ({
            id: i?.id,
            title: i?.title?.value || "",
            weight: i?.weight?.value || "",
            icon: i?.icon?.reference?.image?.url || null,
          })) || [],
      };
    });
};
