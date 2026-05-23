import uniq from "lodash/uniq";
import type { MenuItem } from "@/types/types";
export type CollectionImageMap = Record<string, string | null>;

/** Collect all collection resourceIds recursively */
export const collectCollectionHandles = (items: MenuItem[] = []) => {
  const handles: string[] = [];

  items.forEach((item) => {
    const handle = item.url ? getHandle(item.url) : null;

    if (handle) {
      handles.push(handle);
    }

    if (item?.items?.length) {
      handles.push(...collectCollectionHandles(item.items));
    }
  });

  return uniq(handles);
};

/** Attach images to COLLECTION items */
export const attachImagesToMenu = (
  items: MenuItem[],
  imageMap: Record<string, string | undefined> = {}
): MenuItem[] =>
  items.map((item) => {
    const handle = item.url ? getHandle(item.url) : null;

    return {
      ...item,
      image: handle ? (imageMap[handle] ?? item.image) : item.image,
      url: item.url ? normalizeUrl(item.url) : item.url,
      items: item.items?.length ? attachImagesToMenu(item.items, imageMap) : [],
    };
  });

export const getHandle = (url: string) => {
  const path = new URL(url).pathname;
  const parts = path.split("/").filter(Boolean);
  return parts[parts.length - 1] || null;
};

const shopifyDomain =
  process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN?.replace(/^https?:\/\//, "") || "";

export const normalizeUrl = (url: string) => {
  if (!url.includes(shopifyDomain)) return url;

  // const path = new URL(url).pathname;
  const parsed = new URL(url);
  return `${process.env.NEXT_PUBLIC_SITE_URL}${parsed.pathname}${parsed.search}`;
};

export const normalizeFooterMenu = (items: MenuItem[]): MenuItem[] =>
  items.map((item) => ({
    ...item,
    url: item.url ? normalizeUrl(item.url) : item.url,
    items: item.items?.length ? normalizeFooterMenu(item.items) : [],
  }));

export const getCollectionUrl = (link?: string) => {
  if (!link) return "/";

  // absolute URL
  if (/^https?:\/\//i.test(link)) {
    return link;
  }

  const normalized = link.startsWith("/") ? link : `/${link}`;

  if (normalized.startsWith("/collection")) {
    return normalized;
  }

  return `/collection${normalized}`;
};
