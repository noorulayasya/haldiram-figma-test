import client from "@/query/client";
import { HOME_PAGE_TEASER } from "@/query/query";

export const homepageTeaser = async (handle: string) => {
  try {
    const response = await client.query({
      query: HOME_PAGE_TEASER,
      variables: { handle },
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: {
          cache: "no-store",
        },
      },
    });

    const product = response?.data?.productByHandle;

    const showBanner = product?.showPdpBanner?.value === "true";

    if (!showBanner) return null;

    const banner = product?.banner_data?.reference;

    return {
      title: banner?.title?.value || "",
      description: banner?.description?.value || "",
      buttonTitle: banner?.cta_title?.value || "",
      buttonLink: banner?.cta_link?.value || "",
      image: banner?.background_image?.reference?.image?.url || "",
    };
  } catch (error) {
    console.error("ERROR FETCHING PRODUCT BANNER", error);
    return null;
  }
};
