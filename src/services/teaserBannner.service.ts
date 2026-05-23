import client from "@/query/client";
import { GET_HOMEPAGE_STORY_BANNER } from "@/query/query";

export const fetcHomePageStoryBanner = async () => {
  try {
    const res = await client.query({
      query: GET_HOMEPAGE_STORY_BANNER,
      fetchPolicy: "no-cache",
    });

    const banner = res?.data?.metaobjects?.nodes ?? [];
    return banner;
  } catch (error) {
    console.error(error);
  }
};
