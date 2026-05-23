export const contactPageWrapper = (data) => {
  const page = data?.metaobjects?.nodes?.[0];
  if (!page) return null;

  return {
    id: page.id,
    handle: page.handle,

    heading: page.heading?.value || "",
    subheading: page.subheading?.value || "",
    defaultTab: page.defaultTab?.value || "",
    seoTitle: page.seoTitle?.value || "",
    seoDescription: page.seoDescription?.value || "",

    tabs:
      page.tabs?.references?.nodes?.map((tab) => ({
        id: tab.id,
        handle: tab.handle,

        tabKey: tab.tabKey?.value,
        tabLabel: tab.tabLabel?.value,

        icon: tab.icon?.reference?.image?.url || null,
        activeIcon: tab.activeIcon?.reference?.image?.url || null,

        order: Number(tab.order?.value),
        isEnabled: tab.isEnabled?.value === "true",

        layoutType: tab.layoutType?.value,

        title: tab.title?.value,
        description: tab.description?.value,

        information: [
          {
            id: "general_query",
            title: tab.generalQueryLabel?.value,
            label: tab.generalQueryEmail?.value,
            icon: tab.emailIcon?.reference?.image?.url,
          },
          {
            id: "helpline",
            title: tab.helplineNumberLabel?.value,
            label: tab.helplineNumber?.value,
            icon: tab.phoneIcon?.reference?.image?.url,
          },
          {
            id: "careers",
            title: tab.careersEmailLabel?.value,
            label: tab.careersEmail?.value,
            icon: tab.careersIcon?.reference?.image?.url,
          },
        ],

        offices: [
          {
            key: "corporate",
            label: tab.corporateOfficeLabel?.value,
          },
          {
            key: "registered",
            label: tab.registeredOfficeLabel?.value,
          },
        ],

        notice: {
          icon: tab.noticeIcon?.reference?.image?.url || null,
          title: tab.noticeTitle?.value,
          description: tab.noticeDescription?.value,
          bottomText: tab.noticeBottomText?.value,
          bottomTextTwo: tab.noticeBottomTextTwo?.value,
          linkLabel: tab.noticeLinkLabel?.value,
          linkUrl: tab.noticeLinkUrl?.value,
        },

        formReference: tab.formReference?.reference
          ? {
              id: tab.formReference.reference.id,
              handle: tab.formReference.reference.handle,
              title: tab.formReference.reference.formTitle?.value,
              buttonSumit: tab.formReference.reference.submitLabel?.value,
              complaintText: tab.formReference.reference.complaintText?.value,
            }
          : null,

        formFields:
          tab.formFields?.references?.nodes?.map((field) => ({
            id: field.id,
            handle: field.handle,
            label: field.label?.value,
            fieldType: field.fieldType?.value,
            required: field.required?.value === "true",
            order: Number(field.order?.value),
          })) || [],
      })) || [],
  };
};
