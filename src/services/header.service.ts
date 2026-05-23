import { getHeaderMenu } from "@/server/shopify/header.repo";

export const fetchHeaderMenu = async () => {
  try {
    return await getHeaderMenu();
  } catch (error) {
    console.error("Header service error", error);
    return null;
  }
};
