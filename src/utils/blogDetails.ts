import { map } from "lodash";
interface ArticleData {
  title: string;
  publishedAt?: string;
  contentHtml?: string;
  detailBanner?: {
    reference?: {
      image?: {
        url?: string;
      };
    };
  };
}

export const mapBlogDetailsToBlocks = (article: ArticleData) => {
  if (!article) return [];

  const parser = new DOMParser();

  const doc = parser.parseFromString(article.contentHtml || "", "text/html");

  const blocks: any[] = [];

  /**
   * HERO
   */
  blocks.push({
    type: "hero",
    id: "hero",
    title: article.title,
    date: article.publishedAt
      ? new Date(article.publishedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "",
    image: article?.detailBanner?.reference?.image?.url || "",
  });

  /**
   * ELEMENTS
   */

  const elements = Array.from(doc.body.children);

  let introContent = "";

  const tocItems: any[] = [];
  const sections: any[] = [];

  let currentSection: any = null;
  let sectionIndex = 1;

  elements.forEach((el) => {
    const tag = el.tagName.toLowerCase();

    /**
     * Add iframe class
     */
    el.querySelectorAll("iframe").forEach((iframe) => {
      iframe.classList.add("blog-video");
    });

    /**
     * Paragraph styling
     */
    if (tag === "p") {
      el.classList.add("blog-paragraph");
    }

    /**
     * Image styling
     */
    if (tag === "img") {
      el.classList.add("blog-image");
    }

    /**
     * ONLY H3 IS HEADING
     */
    const isHeading = tag === "h3";

    /**
     * CREATE NEW SECTION
     */
    if (isHeading) {
      /**
       * Push previous section
       */
      if (currentSection) {
        sections.push(currentSection);
      }

      const sectionId = `section-${sectionIndex++}`;

      /**
       * TOC ITEM
       */
      tocItems.push({
        id: sectionId,
        label: (el.textContent?.trim() || "").replace(/:$/, ""),
      });

      /**
       * NEW SECTION
       */
      currentSection = {
        type: "section",
        id: sectionId,
        title: el.textContent?.trim() || "",
        content: "",
      };
    } else {
      if (
        currentSection?.title?.toLowerCase().includes("method") &&
        tag === "p"
      ) {
        const lines = el.innerHTML
          .split("<br>")
          .map((line) => line.trim())
          .filter(Boolean);

        const listItems = lines.map((line) => `<li>${line}</li>`).join("");

        const ul = `<ul class="blog-list">${listItems}</ul>`;

        if (!currentSection) {
          introContent += ul;
        } else {
          currentSection.content += ul;
        }

        return;
      }
      /**
       * Before first heading
       */
      if (!currentSection) {
        introContent += el.outerHTML;
      } else {
        currentSection.content += el.outerHTML;
      }
    }
  });

  /**
   * LAST SECTION
   */
  if (currentSection) {
    sections.push(currentSection);
  }

  /**
   * TOC
   */
  if (tocItems.length) {
    blocks.push({
      type: "toc",
      id: "toc",
      title: "Table of Contents",
      items: tocItems,
    });
  }

  /**
   * INTRO PARAGRAPH
   */
  if (introContent.trim()) {
    blocks.push({
      type: "paragraph",
      id: "intro",
      content: introContent,
    });
  }

  /**
   * CONTENT SECTIONS
   */
  blocks.push(...sections);

  return blocks;
};
