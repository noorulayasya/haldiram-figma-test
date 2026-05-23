export const transformTeaserMetaobject = (metaobject: any) => {
  if (!metaobject) return null;

  let buttonLink = "";
  const value = metaobject?.cta_link?.value;

  try {
    if (!value) {
      buttonLink = "";
    } else if (value.trim().startsWith("{")) {
      // JSON format
      const parsed = JSON.parse(value);
      buttonLink = parsed?.url || "";
    } else {
      // Plain URL
      buttonLink = value;
    }
  } catch (err) {
    console.error("Invalid CTA JSON", {
      value,
      error: err,
    });
    buttonLink = "";
  }

  const desktop = metaobject?.desktopMedia?.reference;
  const mobile = metaobject?.mobileMedia?.reference;

  const getMedia = (media: any) => {
    if (!media) return { image: "", video: "", type: null };

    const type = media?.__typename;

    return {
      type,
      image: type === "MediaImage" ? media?.image?.url || "" : "",
      video:
        type === "Video"
          ? media?.sources?.find((s: any) => s.mimeType === "video/mp4")?.url ||
            media?.sources?.[0]?.url ||
            ""
          : "",
      altText: media?.image?.altText || "",
    };
  };

  return {
    title: metaobject?.title?.value || "",
    description: metaobject?.description?.value || "",
    buttonText: metaobject?.cta_title?.value || "",
    buttonLink,
    // image: metaobject?.background_image?.reference?.image?.url || "",

    desktopMedia: getMedia(desktop),
    mobileMedia: getMedia(mobile),
  };
};
