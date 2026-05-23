"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import { FooterProps, FooterMenu } from "@/types/types";
import _get from "lodash/get";
import Heading from "../Heading/Heading";
import ReadMoreText from "../ReadMoreText/ReadMoreText";
import { renderRichText } from "@/utils/richText";
import { usePathname } from "next/navigation";

const getLinkInfo = (url: string) => {
  if (!url || typeof window === "undefined") {
    return { isExternal: false, isSamePage: false };
  }

  try {
    const current = new URL(window.location.href);
    const link = new URL(url, current.origin);

    const isExternal = link.origin !== current.origin;
    const isSamePage = link.pathname === current.pathname;

    return { isExternal, isSamePage };
  } catch {
    return { isExternal: false, isSamePage: false };
  }
};

const Footer = ({
  footerSiteCopyData,
  menu,
  footerDescription,
  footerShowHide,
  newsletterdata,
  brandLogo,
  socialIcons,
}: FooterProps) => {
  const [open, setOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);

  const Email_Regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;

  const footerMenu = _get(menu, "menu.items", [] as FooterMenu);

  const newsletterdescription = _get(newsletterdata, "description.value", "");
  const newslettertitle = _get(newsletterdata, "title.value", "");
  const newLetterLogo = _get(newsletterdata, "logo.reference.image.url", "");

  const followUsSection = footerMenu?.at(-1);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setMessage("Email address is required.");
      return;
    }

    if (!Email_Regex.test(email)) {
      setIsValidEmail(false);
      setMessage("Please enter a valid email address");
      return;
    }
    setIsValidEmail(true);

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success && data.alreadySubscribed) {
        setMessage("You’re already subscribed");
        setEmail("");
      } else if (data.success) {
        setMessage("Successfully subscribed");
        setEmail("");
      } else {
        setMessage(data.errors?.[0]?.message || "Something went wrong");
      }
    } catch (error) {
      setMessage("Something went wrong");
    }

    setLoading(false);
  };

  useEffect(() => {
    if (open && descriptionRef.current) {
      descriptionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [open]);

  const convertRichTextToHTML = (data: any) => {
    if (!data?.children) return [];

    const result: any[] = [];

    data.children.forEach((node: any, index: number) => {
      if (node.type === "paragraph") {
        const text = node.children?.[0]?.value || "";

        // check if <hr> exists
        if (text.includes("<hr>")) {
          const parts = text.split("<hr>");

          parts.forEach((part: string, i: number) => {
            if (part.trim()) {
              result.push({
                type: "p",
                content: part.trim(),
              });
            }

            // add hr between splits
            if (i !== parts.length - 1) {
              result.push({
                type: "hr",
              });
            }
          });
        } else {
          result.push({
            type: "p",
            content: text.trim(),
          });
        }
      }
    });

    return result;
  };

  const footerDescriptionData = convertRichTextToHTML(footerDescription);
  const url = usePathname();

  useEffect(() => {
    if (!open) return;

    const el = buttonRef.current;
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.pageYOffset - 100;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <footer className="text-[#3E3E3E]">
      {/* ================= NEWSLETTER SECTION ================= */}
      <div className="bg-[#751E00]">
        <div className="max-width-container flex flex-col items-center justify-between gap-2.5 px-6! pt-8! pb-5! text-white md:px-28! lg:flex-row xl:px-58.25!">
          <div className="flex items-start gap-12 md:gap-0">
            {newLetterLogo && (
              <Link href="/">
                <div className="md:hidden">
                  <img
                    src={newLetterLogo}
                    alt="Haldiram's newsletter logo"
                    className="h-[68.43px] w-[73.75px]"
                  />
                </div>
              </Link>
            )}

            <div className="flex max-w-56.75 flex-col gap-2 md:max-w-115.25 lg:max-w-115.25">
              <Heading
                className="font-serif text-[26px]! leading-8.5 text-[#FFF6EC] md:text-[28px]! lg:text-[28px]!"
                level={2}
              >
                {newslettertitle}
              </Heading>

              <ReadMoreText
                text={newsletterdescription}
                textClassName="text-[15px] md:text-[18px] leading-6 text-[#FFF6EC] tracking-[0.6px]"
              />
            </div>
          </div>

          {/* FORM */}
          <div className="flex w-full flex-col gap-2 max-lg:items-center lg:w-fit">
            <div className="flex h-[44px] w-full max-w-[392px] overflow-hidden rounded-[12px] bg-white md:h-9.5 md:max-w-113 lg:w-113">
              <form
                onSubmit={handleSubmit}
                className="flex w-full items-center"
              >
                <input
                  type="email"
                  placeholder={footerSiteCopyData?.emailPlaceholder}
                  className="h-full flex-1 px-4 text-sm text-black focus:outline-none md:h-[38px]"
                  value={email}
                  onChange={(e) => {
                    setMessage("");
                    setEmail(e.target.value);
                  }}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer bg-[#FFD0B3] px-6 py-2 text-lg text-black disabled:opacity-50"
                >
                  {loading ? "..." : "→"}
                </button>
              </form>
            </div>
            {message && (
              <p className="min-h-5 w-full text-sm text-[#FFEBD3]">{message}</p>
            )}
          </div>
        </div>
      </div>

      {/* ================= FOOTER NAVIGATION ================= */}
      <div className="bg-[#FFFDF9]">
        <nav className="max-width-container flex flex-col gap-12 p-4! px-11! py-12! md:gap-2 md:px-12! lg:gap-10 lg:py-9.75! xl:px-40! 2xl:px-63.75!">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
            {/* ===== Corporate Logo Section ===== */}
            <div className="hidden md:flex md:flex-col md:items-start">
              <Link
                href={"/"}
                onClick={(e) => {
                  if (url === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                <img
                  src={brandLogo?.url || "/Assets/Logo.png"}
                  alt={brandLogo?.altText || "Haldiram's logo"}
                  className="mb-6 h-[111px] w-[215px] object-contain"
                />
              </Link>

              <h4 className="w-max text-sm text-[16px]! font-normal tracking-wide text-[#1E1E1E] uppercase">
                {footerSiteCopyData?.officeLabel}
              </h4>

              <p className="mt-2 text-sm leading-relaxed md:text-[14px]">
                {footerSiteCopyData?.corporateName}
              </p>
            </div>

            {/* ===== Footer Menu Sections ===== */}
            {footerMenu?.slice(0, -1).map((section, index) => (
              <div key={index}>
                <h4 className="mb-3 font-normal tracking-wide text-[#1E1E1E] uppercase md:text-[18px]">
                  {section.title}
                </h4>

                <ul className="space-y-2 text-sm text-gray-600 md:text-[14px]">
                  {section?.items?.map((item, i) => {
                    const { isExternal } = getLinkInfo(item.url);

                    return (
                      <li key={i}>
                        <Link
                          href={item.url}
                          target={isExternal ? "_blank" : "_self"}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 transition hover:text-black"
                        >
                          {item.title}
                          {isExternal && <ArrowUpRight size={14} />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* ===== Social Section ===== */}
            <div className="block">
              <h4 className="mb-3 hidden text-sm tracking-wide text-[#1E1E1E] uppercase md:block md:text-[18px]">
                {followUsSection.title}
              </h4>

              <ul className="flex gap-4 text-sm text-gray-600 md:block md:gap-0 md:space-y-3 md:text-[14px]">
                {socialIcons?.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <img
                      src={item.icon ?? ""}
                      alt="Social-icons"
                      className="h-5 w-5"
                    />
                    <Link
                      href={item.url ?? "#"}
                      target="_blank"
                      className="hidden md:block"
                    >
                      {item.platform_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ===== Expand Description ===== */}
          {footerShowHide && (
            <div className="mb-[4.6rem] flex flex-col items-center lg:mb-0">
              <button
                ref={buttonRef}
                onClick={handleToggle}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-gray-200"
              >
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open && (
                <div
                  ref={descriptionRef}
                  className="mt-4 text-center text-sm text-gray-600 lg:text-left"
                >
                  {footerDescriptionData?.map((item: any, i: number) => {
                    switch (item.type) {
                      case "p":
                        return (
                          <p
                            key={i}
                            className="mb-3 leading-relaxed text-gray-700"
                          >
                            {item.content}
                          </p>
                        );

                      case "hr":
                        return (
                          <hr
                            key={i}
                            className="my-4 border-t border-gray-300"
                          />
                        );

                      default:
                        return null;
                    }
                  })}
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
