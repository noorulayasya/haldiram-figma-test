import get from "lodash/get";
import type { SocialMetaObject, SocialImage } from "@/types/types";
import { SOCIAL_CONFIG } from "@/data/constants";

export interface MappedSocialIcon {
  label: string;
  url: string;
  image: SocialImage;
}

/**
 * Maps Shopify metaobject social icons into render-ready data
 */
export function mapSocialIcons(node?: SocialMetaObject): MappedSocialIcon[] {
  if (!node) return [];

  return SOCIAL_CONFIG.reduce<MappedSocialIcon[]>((acc, config) => {
    const image = get(node, `${config.iconKey}.reference.image`);
    const url = get(node, `${config.urlKey}.value`);

    if (!image?.url || !url) return acc;

    acc.push({
      label: config.label,
      url,
      image,
    });

    return acc;
  }, []);
}
