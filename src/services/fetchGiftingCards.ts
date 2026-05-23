import client from "@/query/client";
import { GET_GIFTING_CARDS } from "@/query/query";

export const fetchGiftingCards = async () => {
  try {
    const res = await client.query({
      query: GET_GIFTING_CARDS,
      fetchPolicy: "no-cache",
      context: { fetchOptions: { cache: "no-store" } },
    });

    const nodes = res?.data?.metaobjects?.nodes ?? [];

    return nodes
      .map((n: any) => ({
        id: n.id,

        title: n.title?.value ?? "",
        subTitle: n.subTitle?.value ?? "",
        badge: n.badge?.value ?? "",

        imageUrl: n.image?.reference?.image?.url ?? "",

        // RELATION — DO NOT TOUCH
        tabId: n.tab?.reference?.id ?? "",

        collectionHandle: n.collection?.reference?.handle ?? null,

        order: Number(n.order?.value ?? 999),
      }))
      .sort((a: any, b: any) => a.order - b.order);
  } catch (e) {
    console.error("GIFTING CARDS ERROR", e);
    return [];
  }
};
