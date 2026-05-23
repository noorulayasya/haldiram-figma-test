import client from "@/query/client";
import { TERMS_PAGE_QUERY } from "../query/query";
import { TermsPageResponse, TermsPageVariables } from "../types/types";

export const getTermsPage = async (
  handle: string
): Promise<TermsPageResponse["metaobject"] | null> => {
  try {
    const variables: TermsPageVariables = { handle: "terms" };

    const { data } = await client.query<TermsPageResponse, TermsPageVariables>({
      query: TERMS_PAGE_QUERY,
      variables: {
        handle: handle,
      },
      fetchPolicy: "no-cache",
    });

    return data?.metaobject ?? null;
  } catch (error) {
    console.error("Error fetching Terms page:", error);
    return null;
  }
};
