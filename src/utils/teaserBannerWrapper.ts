// //@ts-nocheck

//@ts-nocheck

export const teaserBannerWrapper = (data) => {
  const transformReference = (reference) => {
    if (!reference) return null;

    // IMAGE
    if (reference.__typename === "MediaImage") {
      return {
        type: "MediaImage",
        image: reference?.image?.url ?? "",
        video: null,
        altText: reference?.image?.altText ?? "",
      };
    }

    // VIDEO
    if (reference.__typename === "Video") {
      const mp4 =
        reference?.sources?.find((s) => s.mimeType === "video/mp4")?.url || "";

      return {
        type: "video",
        url: mp4,
        previewImage: reference?.previewImage?.url ?? "",
      };
    }

    return null;
  };

  const transformObject = (obj) => {
    if (!obj || typeof obj !== "object") return obj;

    const result = {};

    Object.keys(obj).forEach((key) => {
      const value = obj[key];

      if (key === "__typename") return;

      // MetaobjectField
      if (value?.value !== undefined) {
        result[key] = value.value ?? "";
        return;
      }

      // Media reference
      if (value?.reference) {
        result[key] = transformReference(value.reference);
        return;
      }

      // Arrays
      if (Array.isArray(value)) {
        result[key] = value.map((item) =>
          typeof item === "object" ? transformObject(item) : item
        );
        return;
      }

      // Objects
      if (typeof value === "object") {
        result[key] = transformObject(value);
        return;
      }

      result[key] = value;
    });

    /**
     * ✅ NORMALIZE NAMING HERE
     */

    // heading -> title
    if (result.heading && !result.title) {
      result.title = result.heading;
      delete result.heading;
    }

    // subHeading -> description
    if (result.subHeading && !result.description) {
      result.description = result.subHeading;
      delete result.subHeading;
    }

    // ctaText -> buttonText
    if (result.ctaText && !result.buttonText) {
      result.buttonText = result.ctaText;
      delete result.ctaText;
    }

    // ctaUrl -> buttonLink
    if (result.ctaUrl && !result.buttonLink) {
      result.buttonLink = result.ctaUrl;
      delete result.ctaUrl;
    }

    return result;
  };

  return Array.isArray(data)
    ? data.map(transformObject)
    : transformObject(data);
};
