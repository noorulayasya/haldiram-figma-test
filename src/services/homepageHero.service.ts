// @/services/homepageHero.service.ts

import client from "@/query/client";
import { GET_HOMEPAGE_HERO_QUERY } from "@/query/query";

export const fetchHomepageHero = async () => {
  try {
    const response = await client.query({
      query: GET_HOMEPAGE_HERO_QUERY,
      fetchPolicy: "no-cache",
      context: {
        fetchOptions: { cache: "no-store" },
      },
    });

    const heroes = response.data?.metaobjects?.nodes;

    if (!heroes?.length) return [];

    return heroes.map((hero) => {
      // helper to extract media
      const getMediaData = (mediaField) => {
        const reference = mediaField?.reference;
        const type = reference?.__typename;

        let videoUrl = null;

        if (type === "Video") {
          const mp4Source = reference?.sources?.find(
            (s) => s.mimeType === "video/mp4"
          );
          videoUrl = mp4Source?.url || null;
        }

        return {
          type,
          image:
            type === "MediaImage"
              ? reference?.image?.url || null
              : reference?.previewImage?.url || null,
          video: videoUrl,
        };
      };

      // get desktop + mobile media
      const desktop = getMediaData(hero.desktopMedia);
      const mobile = getMediaData(hero.mobileMedia);

      // fallback to file if both missing
      const fallback = getMediaData(hero.file);

      return {
        id: hero.id,
        handle: hero.handle,
        title: hero.title?.value || "",
        buttonText: hero.buttonText?.value || "",
        buttonLink: hero.buttonLink?.value || "",

        // 👇 separate media (best practice)
        desktopMedia: desktop.type ? desktop : fallback,
        mobileMedia: mobile.type ? mobile : fallback,
      };
    });
  } catch (error) {
    console.error("ERROR FETCHING HERO:", error);
    return null;
  }
};
