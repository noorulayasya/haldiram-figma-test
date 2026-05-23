// ---- Utility Functions ----

import { Payload, PdpNavSection } from "@/types/types";

const toCamelCase = (str: string): string =>
  str.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());

const normalizeId = (key: string): string => {
  if (key === "read_reviews") return "reviews";
  return toCamelCase(key);
};

const toTitleCase = (str: string): string =>
  str
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

// ---- Main Function ----

export default function buildPdpNavSections(payload: Payload): PdpNavSection[] {
  const nodes = payload?.data?.product?.metafield?.references?.nodes ?? [];

  return nodes
    .slice()
    .sort((a, b) => Number(a.order.value) - Number(b.order.value))
    .map((node) => ({
      id: normalizeId(node.tab_key.value),
      label: toTitleCase(node.label.value),
      visible: true,
    }));
}
