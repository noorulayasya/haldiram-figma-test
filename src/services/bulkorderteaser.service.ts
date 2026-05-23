import client from "@/query/client";
import { HOME_PAGE_BULK_ORDER_DATA } from "@/query/query";

export const bulkorderteaser = async () => {
  try {
    const response = await client.query({
      query: HOME_PAGE_BULK_ORDER_DATA,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const nodes = response?.data?.metaobjects?.nodes || [];

    if (!nodes.length) return [];

    const transformedData = nodes.map((item: any) => {
      const background = item?.background?.reference;
      const desktop = item?.desktopMedia?.reference;
      const mobile = item?.mobileMedia?.reference;

      const getMedia = (media: any) => {
        if (!media)
          return { type: null, image: null, video: null, altText: "" };

        const type = media?.__typename;
        return {
          type,
          image: type === "MediaImage" ? media?.image?.url || null : null,
          video:
            type === "Video"
              ? media?.sources?.find((s: any) => s.mimeType === "video/mp4")
                  ?.url ||
                media?.sources?.[0]?.url ||
                null
              : null,
          altText: media?.image?.altText || "",
        };
      };

      return {
        id: item?.id,
        handle: item?.handle,

        title: item?.heading?.value || "",
        description: item?.subHeading?.value || "",

        buttonText: item?.ctaText?.value || "",
        buttonLink: item?.ctaUrl?.value || "",

        order: Number(item?.order?.value || 0),

        // fallback media (old system)
        background: getMedia(background),

        // new system (preferred)
        desktopMedia: getMedia(desktop),
        mobileMedia: getMedia(mobile),
      };
    });

    // Sort by order
    return transformedData.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error("error fetching bulk order teaser ::", error);
    return [];
  }
};
