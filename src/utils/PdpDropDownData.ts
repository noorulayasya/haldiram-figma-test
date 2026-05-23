export const PDPDropDownData = (productMetafields: any) => {
  if (!productMetafields) return null;

  const bannerData =
    productMetafields?.data?.productByHandle?.banner_data?.reference || null;

  const deliveryTab =
    productMetafields?.data?.productByHandle?.delivery_tab?.references?.nodes ||
    [];

  const detailTab =
    productMetafields?.data?.productByHandle?.detail_tab?.references?.nodes ||
    [];

  const itemsIncluded =
    productMetafields?.data?.productByHandle?.items_included_tab?.references
      ?.nodes || [];

  const cardTypes = productMetafields?.data?.cardTypes?.nodes || [];

  const CARD_OPTIONS = cardTypes.map((card: any) => ({
    label: card?.title?.value || "",
    value: card?.id,
  }));

  // const poojaThaliNodes = productMetafields?.data?.poojaThaliList?.nodes || [];

  // const POOJA_THALI_OPTIONS = poojaThaliNodes
  //   .sort((a, b) => Number(a.order.value) - Number(b.order.value))
  //   .map((item: any) => ({
  //     label: `${item.title.value} (${item.price.value}₹)`,
  //     title: `${item.title.value}`,
  //     value: item.id,
  //     price: item.price.value,
  //   }));

  return {
    bannerData,
    deliveryTab,
    detailTab,
    itemsIncluded,
    CARD_OPTIONS,
    // POOJA_THALI_OPTIONS,
  };
};
