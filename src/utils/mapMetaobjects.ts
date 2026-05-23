import { ShopifyMetaobject } from "@/types/types";

export interface MappedMetaobject {
  [key: string]: string | { url: string; alt: string };
}

export function mapMetaobjects(
  nodes: ShopifyMetaobject[] = []
): MappedMetaobject[] {
  return nodes.map((node) => {
    const mapped: MappedMetaobject = {};

    Object.entries(node).forEach(([key, field]) => {
      if (key === "__typename" || typeof field === "string") return;

      // Image field
      if (field?.reference?.image) {
        mapped[key] = {
          url: field.reference.image.url,
          alt: field.reference.image.altText || "",
        };
      }
      // Value field
      else if (field?.value !== undefined) {
        mapped[key] = field.value;
      }
    });

    return mapped;
  });
}
