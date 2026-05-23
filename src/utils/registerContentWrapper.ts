export const ResgisterContentWrapper = (data: any) => {
  const res = data?.metaobjects?.nodes[0];

  return {
    emailLabel: res?.emailLabel,
    emailPlaceholder: res?.emailPlaceholder,
    firstNameLabel: res?.firstNameLabel,
    firstNamePlaceholder: res?.firstNamePlaceholder,
    lastNameLabel: res?.lastNameLabel,
    lastNamePlaceholder: res?.lastNamePlaceholder,
    heading: res?.heading,
    loginPromptText: res?.loginPromptText,
    mobileLabel: res?.mobileLabel,
    mobilePlaceholder: res?.mobilePlaceholder,
    page_key: res?.page_key,
    registerButtonText: res?.registerButtonText,
    subheading: res?.subheading,
  };
};
