import {
  COLLECTION_IMAGE_QUERY_BY_HANDLE,
  HEADER_QUERY,
  GET_BRAND_LOGO,
} from "@/query/query";
import client from "@/query/client";
import {
  attachImagesToMenu,
  collectCollectionHandles,
} from "@/utils/menu.utils";
import {
  HeaderMenuResponse,
  MenuItem,
  CollectionByHandleResponse,
} from "@/types/types";

export const getHeaderMenu = async (): Promise<
  HeaderMenuResponse & { logo?: any }
> => {
  const [headerRes, logoRes] = await Promise.all([
    client.query({
      query: HEADER_QUERY,
      fetchPolicy: "no-cache",
    }),
    client.query({
      query: GET_BRAND_LOGO,
      fetchPolicy: "no-cache",
    }),
  ]);

  const data = headerRes.data;

  const logo = logoRes?.data?.shop?.brand?.logo?.image ?? null;

  const items: MenuItem[] = data?.menu?.items ?? [];
  const bottomLinks = data?.bottomLinks?.items ?? [];
  const startAGift = data?.startAGift ?? { title: "", items: [] };

  const handles = collectCollectionHandles(items);

  if (!handles.length) {
    return {
      logo,
      menu: { items },
      bottomLinks: {
        items: attachImagesToMenu(bottomLinks),
      },
      startAGift: {
        ...startAGift,
        items: attachImagesToMenu(startAGift.items),
      },
    };
  }

  const imageMap: Record<string, string | undefined> = {};

  for (const handle of handles) {
    const res = await client.query<{
      collection: CollectionByHandleResponse["collection"];
    }>({
      query: COLLECTION_IMAGE_QUERY_BY_HANDLE,
      variables: { handle },
      fetchPolicy: "no-cache",
    });

    imageMap[handle] = res?.data?.collection?.image?.url ?? undefined;
  }

  return {
    logo,
    menu: {
      items: attachImagesToMenu(items, imageMap),
    },
    bottomLinks: {
      items: attachImagesToMenu(bottomLinks),
    },
    startAGift: {
      ...startAGift,
      items: attachImagesToMenu(startAGift.items),
    },
  };
};
