import { ProductTabData } from "@/types/types";

export function mapProductTabData(apiResponse: any): ProductTabData {
  // DETAILS (new structure)

  const detailsNodes = apiResponse?.detailsTabId?.[0]?.references?.nodes ?? [];

  const details = detailsNodes.map((node: any) => ({
    label: node?.title?.value ?? "",
    value: node?.value?.value ?? "", // adjust if value comes from another field
  }));

  // ITEMS INCLUDED (new structure)
  const itemsNodes = apiResponse?.itemsIncludedId;

  const itemsIncluded = itemsNodes?.length
    ? itemsNodes.map((node: any, index: number) => {
        const titleField = node?.title?.value;
        const quantityField = node?.weight?.value;
        const imageField = node?.icon?.reference?.image?.url ?? "";

        return {
          id: node.id ?? String(index),
          name: titleField?.toUpperCase() ?? "",
          weight: quantityField ?? "",
          imageUrl: imageField ?? "",
        };
      })
    : [];

  const delivery =
    apiResponse?.deliveryTab?.map((node: any) => ({
      packing: node?.title?.value ?? "",
      description: node?.value?.value ?? "",
    })) ?? [];

  return {
    details,
    itemsIncluded,
    delivery,
  };
}
