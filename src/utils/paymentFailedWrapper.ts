export const paymentFailedWrapper = (data: any) => {
  const node = data?.metaobjects?.nodes?.[0];

  return {
    heading: node?.heading?.value,
    description: node?.description?.value,
    ctaLabel: node?.ctaLabel?.value,
    ctaUrl: node?.ctaUrl?.value,
    icon: node?.icon?.reference?.image?.url,
  };
};
