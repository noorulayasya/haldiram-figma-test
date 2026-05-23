import React from "react";
import BlogDetailsPage from "@/components/Details/BlogDetailsPage";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { getCopy } from "@/utils/common.utils";

type PageProps = {
  params: Promise<{
    blog: string;
    article: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { blog, article } = await params;
  const siteCopy = await fetchSiteCopy();

  return (
    <BlogDetailsPage
      blogHandle={blog}
      articleHandle={article}
      continueTitle={getCopy(siteCopy, "custom.continue_reading_label")}
    />
  );
}
