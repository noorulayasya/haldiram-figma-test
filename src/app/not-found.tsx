import ErrorPage from "@/components/ErrorPage/ErrorPage";
import { get404PageData } from "@/services/error404.service";
import { mapError404Data } from "@/utils/error404Mapper";
import { ErrorPageData } from "@/types/types";

export const dynamic = "force-dynamic";

export default async function NotFound() {
  const response = await get404PageData();

  if (!response) return null;

  const data: ErrorPageData = mapError404Data(response);

  return <ErrorPage {...data} />;
}
