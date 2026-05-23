export const loginContentWarpper = (data: any) => {
  const res = data?.metaobjects?.nodes[0];

  return {
    emailLabel: res?.emailLabel?.value,
    emailPlaceholder: res?.emailPlaceholder?.value,
    forgotPassword: res?.forgotPassword?.value,
    heading: res?.heading?.value,
    loginButtonText: res?.loginButtonText?.value,
    noIndex: res?.noIndex?.value,
    page_key: res?.page_key?.value,
    password: res?.password?.value,
    passwordPlaceholder: res?.passwordPlaceholder?.value,
    registerPromptText: res?.registerPromptText?.value,
    seoDescription: res?.seoDescription?.value,
    seoTitle: res?.seoTitle?.value,
    subheading: res?.subheading?.value,
  };
};
