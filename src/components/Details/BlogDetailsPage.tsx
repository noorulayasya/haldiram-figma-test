"use client";
import React, { useRef, useState, useEffect } from "react";
import HaldiramsJournalSection from "../Sections/HaldiramsJournalSection";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import ShareButton from "../SharingIcon/BlogShareIcon";
import ReviewImage from "../../../public/images/ReviewImage1.png";
import BlogDetailCard from "../Card/BlogDetailCard";
import { getBlogDetailsPageContent } from "@/services/blogDetailPage.service";
import { mapBlogDetailsToBlocks } from "@/utils/blogDetails";
import { JOURNAL_TABS } from "@/data/constants";

interface BlogProps {
  blogHandle: string;
  articleHandle: string;
  continueTitle: any;
}

function BlogDetailsPage({
  blogHandle,
  articleHandle,
  continueTitle,
}: BlogProps) {
  const navRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const blockObserver = useRef(false);

  const [active, setActive] = useState("");

  const [blogData, setBlogData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [continueReading, setContinueReading] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState(JOURNAL_TABS[0]);
  const [prevBtn, setPrevBtn] = useState<HTMLButtonElement | null>(null);
  const [nextBtn, setNextBtn] = useState<HTMLButtonElement | null>(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    blockObserver.current = true;

    const navHeight = navRef.current?.offsetHeight ?? 0;

    const elementTop = el.offsetTop;

    const scrollPosition = elementTop - navHeight - 120;

    window.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });

    setTimeout(() => {
      blockObserver.current = false;
    }, 800);
  };

  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (blockObserver.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => {
      observerRef.current?.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!blogHandle || !articleHandle) return;

    const fetchBlog = async () => {
      try {
        setLoading(true);

        const article = await getBlogDetailsPageContent({
          blogHandle,
          articleHandle,
        });

        const mappedData = mapBlogDetailsToBlocks(article);

        setBlogData(mappedData);

        const continueArticles = article.blog.articles.nodes
          .filter((item) => item.handle !== articleHandle)
          .map((item) => ({
            ...item,
            blog: blogHandle,
          }));

        setContinueReading(continueArticles);
        setLoading(true);
      } catch (err) {
        console.error("BLOG ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [blogHandle, articleHandle]);

  return (
    <div className="max-width-container">
      <div className="flex flex-col justify-between gap-16 md:mb-10 md:flex-row">
        <div className="w-full md:px-0">
          <div className="mt-8 mb-6 px-0! md:mt-2.5 md:mb-5.5 md:p-2.5! lg:mt-2.5 lg:mb-5.5 lg:p-2.5!">
            <Breadcrumb
              classPadding="px-0!"
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/Blog-List" },
                { label: articleHandle },
              ]}
            />
          </div>

          <div className="flex flex-col gap-8 md:gap-6.75">
            {blogData.map((block, index) => {
              switch (block.type) {
                case "hero":
                  return (
                    <React.Fragment key={index}>
                      <section className="">
                        <div className="flex flex-col gap-3.5 md:gap-6">
                          <h1 className="text-[26px]! md:text-[32px]! md:leading-[112%] md:text-[#AF431D]">
                            {block.title}
                          </h1>

                          <div className="flex items-center gap-6 md:justify-start">
                            <p className="text-[15px] text-[#797979] capitalize md:text-[18px] md:leading-[112%] md:text-[#1E1E1E]">
                              {block.date}
                            </p>

                            <div className="flex items-center gap-3">
                              <p className="text-[15px] text-[#797979] capitalize md:text-[18px]! md:leading-[112%] md:text-[#1E1E1E]">
                                Share:
                              </p>

                              <ShareButton />
                            </div>
                          </div>
                        </div>
                      </section>

                      <section>
                        <div className="h-auto w-full">
                          <img
                            src={block.image || ReviewImage.src}
                            alt="Review"
                            className="h-full w-full rounded-3xl object-contain md:rounded-none"
                          />
                        </div>
                      </section>
                    </React.Fragment>
                  );

                case "paragraph":
                  return (
                    <section
                      key={index}
                      id={block.id}
                      data-section
                      className="pb-1 md:pb-4.5"
                    >
                      {/* <p>{block.content}</p> */}
                      <div
                        dangerouslySetInnerHTML={{ __html: block.content }}
                      />
                    </section>
                  );

                case "toc":
                  return (
                    <section key={index}>
                      <div className="rounded-xl border border-[#D0622354] bg-[#FFF6EC] p-6.5">
                        <h2 className="text-[26px]! font-normal text-[#751E00] md:text-[32px]! md:text-[#AF431D]">
                          {block.title}
                        </h2>

                        <div className="my-5 border-t border-[#000000] opacity-12"></div>

                        {/* LIST */}
                        <ul className="mx-5 list-disc space-y-1">
                          {block.items?.map((item) => (
                            <li
                              key={item.id}
                              onClick={() => scrollToSection(item.id)}
                              className={`cursor-pointer text-[15px]! font-medium text-[#751E00] md:text-[#AF431D] ${active === item.id ? "font-semibold text-[#AF431D]" : ""} `}
                            >
                              {item.label}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  );

                case "section":
                  return (
                    <section
                      key={index}
                      id={block.id}
                      data-section
                      className="scroll-mt-24"
                    >
                      <div className="flex flex-col gap-6">
                        <h3 className="text-[16px]! leading-[21.12px] font-medium tracking-[1.28px] text-[#751E00] capitalize md:text-[22px]! md:leading-[26.4px] md:font-normal md:tracking-[0.44px] md:text-[#121212]">
                          {block.title}
                        </h3>

                        <div
                          className="blog-data"
                          dangerouslySetInnerHTML={{ __html: block.content }}
                        />

                        {block.image && (
                          <div className="h-auto w-full">
                            <img
                              src={block.image}
                              alt={block.title}
                              className="h-full w-full rounded-3xl object-contain"
                            />
                          </div>
                        )}

                        {block.subTitle && (
                          <p className="text-[22px]">{block.subTitle}</p>
                        )}

                        {block.subContent && <span>{block.subContent}</span>}
                      </div>
                    </section>
                  );

                default:
                  return null;
              }
            })}
          </div>
        </div>

        {/* DESKTOP */}
        <div className="mt-[179px] hidden flex-col gap-8 md:flex">
          <h3 className="md:text-[32px]! text-[26px]! font-normal text-[#AF431D]">
            {continueTitle}
          </h3>
          {/* DESKTOP */}
          <div className="flex flex-col gap-4">
            {continueReading.map((item, index) => (
              <BlogDetailCard
                key={index}
                data={{
                  ...item,
                  image: item.image?.url,
                  category: item.tags,
                  date: item.publishedAt
                    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "",
                  description: item.excerpt,
                }}
                isLayout="horizontal"
                activeTab=""
                className="min-h-45 pb-0!"
                titleContainer="flex-1 py-[5px]! p-0! md:p-0! md:py-2!"
                dateContainer="text-[10px]"
                titleClass="line-clamp-2"
                badgeclassName="text-[12px]!"
                descriptionClass="line-clamp-2 text-[#797979]"
              />
            ))}
          </div>
        </div>

        {/* MOBILE */}
        <div className="flex flex-col gap-6 md:hidden">
          <div className="">
            {continueReading.length > 0 && (
              <HaldiramsJournalSection
                apiData={continueReading.map((item) => ({
                  ...item,
                  image: item.image?.url,
                  category: item.tags,
                  date: item.publishedAt
                    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "",
                  description: item.excerpt,
                }))}
                hideTabs={true}
                changeHeader={continueTitle}
                seeAllLabel="See All"
                journalLink="/Blog-List"
                seeAllGap=" flex flex-col gap-8"
                linkClass="underline text-[#1E1E1E]!"
                headingClassContainer="px-0!"
                continueHeading="pb-8"
                breakpoints={{
                  0: { slidesPerView: 1, spaceBetween: 14 },
                  375: { slidesPerView: 1.25, spaceBetween: 20 },
                  480: { slidesPerView: 2, spaceBetween: 14 },
                  750: { slidesPerView: 2, spaceBetween: 24 },
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDetailsPage;
