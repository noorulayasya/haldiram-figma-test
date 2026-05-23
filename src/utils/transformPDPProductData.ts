import {
  PriceAndDiscount,
  QuantityOption,
  ReadMoreText,
  TransformedProductData,
} from "@/types/types";

export function transformProductData(
  input: any
): TransformedProductData | null {
  const product = input?.data?.productByHandle;

  if (!product) return null;

  const stripHtml = (html: string = ""): string =>
    html.replace(/<[^>]*>/g, "").trim();

  const extractNumber = (str: string = ""): number =>
    Number(str.match(/\d*\.?\d+/)?.[0] ?? 1);

  // IMAGE GALLERY
  const imageGallaryData =
    product.media?.edges
      ?.map(({ node }: any) => {
        // IMAGE
        if (node.mediaContentType === "IMAGE") {
          return {
            type: "image" as const,
            url: node?.image?.url ?? "",
          };
        }

        // VIDEO
        if (node.mediaContentType === "VIDEO") {
          // pick best mp4 source
          const mp4Source = node?.sources?.find((s: any) => s.format === "mp4");

          return {
            type: "video" as const,
            url: mp4Source?.url ?? "",
            thumbnail: node?.previewImage?.url ?? "",
            alt: node?.previewImage?.altText ?? "Video",
          };
        }

        return null;
      })
      .filter(Boolean) || [];

  // HEADING
  const heading: string = product.title ?? "";

  // FIRST AVAILABLE VARIANT
  const firstAvailableVariant =
    product.variants?.edges?.find((v: any) => v.node.availableForSale)?.node ||
    product.variants?.edges?.[0]?.node;

  // PRICE
  const priceAndDiscount: PriceAndDiscount | null = firstAvailableVariant
    ? {
        sellingPrice: Number(firstAvailableVariant.price?.amount ?? 0),
        mrp: Number(firstAvailableVariant.compareAtPrice?.amount ?? 0),
      }
    : null;

  const shortDescription = product?.shortDescription?.value ?? "";

  // DESCRIPTION
  const readMoreTextData: ReadMoreText = {
    text: stripHtml(shortDescription),
  };

  const fullDescription: ReadMoreText = {
    text: stripHtml(product.descriptionHtml ?? ""),
  };

  const descriptionHtml = product.descriptionHtml ?? "";

  // QUANTITY OPTIONS
  const quantityOption: QuantityOption[] =
    product.variants?.edges?.map(({ node }: any) => {
      const variantImages =
        node?.metafield?.references?.edges
          ?.map((edge: any) => edge?.node?.image?.url)
          ?.filter(Boolean)
          ?.map((url: string) => ({
            type: "image" as const,
            url,
          })) || [];

      return {
        label: node.title.replace(/\bof\b/i, "Of"),
        value: extractNumber(node.title),
        variantId: node.id,
        available: node.availableForSale,
        price: node.price,
        compareAtPrice: node.compareAtPrice,
        quantityAvailable: node.quantityAvailable,
        offerNote: node.offerNote?.value ?? null,
        images: variantImages,
      };
    }) || [];

  const poojaThaliNodes = product?.selectedThalis?.references?.nodes || [];

  const POOJA_THALI_OPTIONS = poojaThaliNodes
    .sort((a, b) => Number(a.order.value) - Number(b.order.value))
    .map((item: any) => ({
      label: `${item.title.value} (${item.price.value}₹)`,
      title: `${item.title.value}`,
      value: item.id,
      price: item.price.value,
    }));

  return {
    imageGallaryData,
    heading,
    priceAndDiscount,
    readMoreTextData,
    quantityOption,
    fullDescription,
    descriptionHtml,
    shortDescription,
    POOJA_THALI_OPTIONS,
  };
}

export const transformPDPData = (input: any) => {
  if (!input?.data?.productByHandle) return null;

  const product = input.data.productByHandle;

  // ---------------- HELPERS ----------------
  const toTitleCase = (str: string): string =>
    str
      ?.toLowerCase()
      ?.split(" ")
      ?.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      ?.join(" ");

  // ---------------- CARD OPTIONS ----------------
  let CARD_OPTIONS: { label: string; value: string }[] = [];

  try {
    if (product?.dropdown_option_custom?.value) {
      CARD_OPTIONS = JSON.parse(product.dropdown_option_custom.value).map(
        (option: string) => ({
          label: `${toTitleCase(option)} Card`,
          value: option.toLowerCase(),
        })
      );
    }
  } catch (error) {
    console.error("Error parsing dropdown_option_custom:", error);
  }

  return {
    CARD_OPTIONS,
  };
};
