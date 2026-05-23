import BlogList from "@/components/Card/BlogList";
import { getBlogListing } from "@/services/blogcard.service";
import { getBlogSortByCategories } from "@/services/blogSortBy.service";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { getCopy } from "@/utils/common.utils";

export default async function Page() {
  const [storiesRes, recipesRes, siteCopy] = await Promise.all([
    getBlogListing("stories"),
    getBlogListing("our-recipes"),
    fetchSiteCopy(),
  ]);

  const sortCategories = await getBlogSortByCategories();

  const mapBlogData = (articles: any[], blogHandle: string) =>
    articles.map((item: any) => ({
      title: item.title,
      description: item.excerpt,
      date: item.publishedAt,
      image: item.image?.url,
      altText: item.image?.altText || item.title,
      tags: item.tags,
      blog: blogHandle,
      handle: item.handle,
      link: `/Blog/${blogHandle}/${item.handle}`,
      videoUrl: item?.videoUrl?.value ?? "",
      isTrending: item.isTrending?.value === "true",
      category:
        item.tags?.length > 0
          ? item.tags
          : item?.sortCategory?.reference?.name?.value
            ? [item?.sortCategory?.reference?.name?.value]
            : [],
      sortCategory:
        item.sortCategory?.reference?.handle ||
        item.sortCategory?.reference?.name?.value
          ?.trim()
          ?.toLowerCase()
          ?.replace(/\s+/g, "-")
          ?.replace(/&/g, "")
          ?.replace(/--+/g, "-"),
    }));

  const allData = {
    stories: mapBlogData(storiesRes?.blog?.articles?.nodes || [], "stories"),
    "our-recipes": mapBlogData(
      recipesRes?.blog?.articles?.nodes || [],
      "our-recipes"
    ),
  };

  const tabsData = [
    { label: storiesRes?.blog?.title || "Stories", value: "stories" },
    { label: recipesRes?.blog?.title || "Our Recipes", value: "our-recipes" },
  ];

  return (
    <main>
      <BlogList
        allData={allData}
        tabsData={tabsData}
        sortCategories={sortCategories}
        title={getCopy(siteCopy, "custom.journal_title")}
        description={getCopy(siteCopy, "custom.journal_description")}
      />
    </main>
  );
}
