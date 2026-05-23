import { fetchpdpSectionData } from "@/services/pdpSectionData.service";

// PDP Dynamic Title

export async function getDynamicTitle(handle?: string, defaultTitle = " ") {
  if (!handle) return { title: defaultTitle };
  try {
    const data = await fetchpdpSectionData(handle);
    const productTitle = data?.data?.productByHandle?.title;
    return { title: `${productTitle || defaultTitle} | Haldirams` };
  } catch (error) {
    return { title: defaultTitle };
  }
}
