import client from "@/query/client";
import { GET_PRODUCT_CATEGORY_PARENT } from "@/query/query";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export async function getPLPBreadcrumb(
  handle: string
): Promise<BreadcrumbItem[]> {
  try {
    const { data } = await client.query({
      query: GET_PRODUCT_CATEGORY_PARENT,
      variables: { handle },
      fetchPolicy: "no-cache", // ensures fresh CMS data
    });

    const currentLabel = data?.metaobject?.labelField?.value;

    const parentLabel =
      data?.metaobject?.parentField?.reference?.parentLabel?.value;

    const parentHandle = data?.metaobject?.parentField?.reference?.handle;

    const items: BreadcrumbItem[] = [{ label: "Home", href: "/" }];

    if (parentLabel && parentHandle) {
      items.push({
        label: parentLabel,
        href: `/collection/${parentHandle}`,
      });
    }

    if (currentLabel) {
      items.push({
        label: currentLabel,
        href: `/collection/${handle}`,
      });
    }

    return items;
  } catch (error) {
    console.error("Breadcrumb service error:", error);

    return [
      { label: "Home", href: "/" },
      {
        label: handle
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()),
      },
    ];
  }
}
