export interface TrackOrderData {
  id: string;
  handle: string;
  title: string;
  description: string;
  label: string;
  placeholder: string;
  buttonText: string;
  trackingUrl: string | null;
  logo: {
    url: string;
    altText: string;
  };
}

export const trackOrderWrapper = (data: any): TrackOrderData => {
  return {
    id: data?.id,
    handle: data?.handle,
    title: data?.title?.value,
    description: data?.description?.value,
    label: data?.label?.value,
    placeholder: data?.placeholder?.value,
    buttonText: data?.buttonText?.value,
    trackingUrl: data?.trackingUrl?.value || null,
    logo: {
      url: data?.logo?.reference?.image?.url,
      altText: data?.logo?.reference?.image?.altText,
    },
  };
};
