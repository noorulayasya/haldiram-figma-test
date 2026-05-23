import { Metadata } from "next";
import PLPClient from "../../plp-client/PLPClient";
import { plp } from "@/services/plpfilter.service";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { fetchProductCategories } from "@/services/getProductsCategory.service";
// import { getPLPBreadcrumb } from "@/services/productCategory.service";
import { mapProducts } from "@/services/plpProductsWrapper.service";
import { mapMetaobjectsToIconCards } from "@/utils/mapProductsCategoryToIconCard";

interface ParamDefine {
  params: Promise<{
    collection: string;
    category: string;
  }>;
}

function formatTitle(text?: string) {
  if (!text) return "";
  return text
    .replace(/-/g, " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: ParamDefine): Promise<Metadata> {
  const { category } = await params;
  const data = await plp({ handle: category });

  const titleText = data?.collection?.seo?.title || category;
  const formattedTitle = formatTitle(titleText);

  return {
    title: `${formattedTitle} | Haldiram's`,
    description: data?.collection?.seo?.description ?? "",
  };
}

export default async function PLPPage({ params }: ParamDefine) {
  const { category } = await params;

  const [catResponse, plpResponse, siteCopy] = await Promise.all([
    fetchProductCategories("plp"),
    plp({ handle: category }),
    // getPLPBreadcrumb(category),
    fetchSiteCopy(),
  ]);

  // Transform data on the server before passing it down
  const initialProducts = mapProducts(plpResponse);
  const iconCategories = mapMetaobjectsToIconCards(catResponse);

  return (
    <PLPClient
      category={category}
      siteCopy={siteCopy}
      initialData={plpResponse?.collection}
      initialProducts={initialProducts}
      iconCategories={iconCategories}
      // breadcrumbItems={breadcrumb}
    />
  );
}
