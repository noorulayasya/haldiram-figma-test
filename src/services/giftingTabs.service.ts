import client from "@/query/client";
import { GET_GIFTING_TABS } from "@/query/query";

export const fetchGiftingTabs = async () => {
  try {
    const res = await client.query({
      query: GET_GIFTING_TABS,
      fetchPolicy: "no-cache",
      context: { fetchOptions: { cache: "no-store" } },
    });

    const nodes = res?.data?.metaobjects?.nodes ?? [];

    return nodes
      .map((n: any) => ({
        id: n.id, // KEEP RAW GID
        label: n.label?.value ?? "",
        order: Number(n.order?.value ?? 999),
      }))
      .sort((a: any, b: any) => a.order - b.order);
  } catch (e) {
    console.error("GIFTING TABS ERROR", e);
    return [];
  }
};
