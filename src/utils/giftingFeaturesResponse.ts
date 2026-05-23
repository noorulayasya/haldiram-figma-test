export const transformGiftingFeatures = (nodes: any[] = []) => {
  if (!Array.isArray(nodes)) return [];

  return nodes
    .map((node: any) => {
      const fieldMap: Record<string, any> = {};

      node.fields?.forEach((field: any) => {
        fieldMap[field.key] = field;
      });

      return {
        id: node.id,
        label: fieldMap.label?.value ?? "",
        imageUrl: fieldMap.image?.reference?.image?.url ?? "",
        altText: fieldMap.image?.reference?.image?.altText ?? "",
        order: Number(fieldMap.order?.value ?? 0),
      };
    })
    .sort((a, b) => a.order - b.order);
};
