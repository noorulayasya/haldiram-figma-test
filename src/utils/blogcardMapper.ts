export const mapShopifyArticles = (data: any) => {
  const rawArticles = data?.articleByHandle
    ? [data.articleByHandle]
    : data?.nodes || (Array.isArray(data) ? data : [data]);

  return rawArticles.map((article: any) => {
    const rawDescription = article.contentHtml || article.excerpt || "";
    const cleanDescription = rawDescription.replace.substring(0, 150) + "...";

    return {
      title: article.title || "Untitled",
      description: cleanDescription || "No description available.",
      image: article.image?.url || "/images/fallback-img.jpg",
      date: article.publishedAt,
      category: article.tags?.[0] || "Journal",
    };
  });
};
