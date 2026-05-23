"use client";

import { useEffect, useRef, useState } from "react";

import type { InfiniteScrollerProps, Announcement } from "@/types/types";
import Link from "next/link";

export default function InfiniteScroller({
  announcementsData,
  animateConditionally = false,
  fullWidth = false,
}: InfiniteScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  const { announcements, contact } = announcementsData;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let scrollTimeout: ReturnType<typeof setTimeout> | null = null;
    const pause = () => scroller.setAttribute("data-paused", "true");
    const resume = () => scroller.removeAttribute("data-paused");

    const handleScroll = () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(resume, 150);
    };

    scroller.addEventListener("mouseenter", pause);
    scroller.addEventListener("mouseleave", resume);
    scroller.addEventListener("touchstart", pause, { passive: true });
    scroller.addEventListener("touchend", resume);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      scroller.removeEventListener("mouseenter", pause);
      scroller.removeEventListener("mouseleave", resume);
      scroller.removeEventListener("touchstart", pause);
      scroller.removeEventListener("touchend", resume);
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, [mounted, announcementsData]);

  useEffect(() => {
    if (!mounted) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const inner = scroller.querySelector<HTMLUListElement>(".scroller__inner");
    let shouldAnimate = true;
    if (!inner) return;

    const calculate = () => {
      requestAnimationFrame(() => {
        const totalWidth = inner.scrollWidth;
        const containerWidth = scroller.clientWidth;
        const announcementCount = inner.children.length;

        const speed = 60; // pixels per second
        const duration = totalWidth / speed;

        inner.style.setProperty("--marquee-duration", `${duration}s`);
        inner.style.setProperty("--marquee-distance", `${totalWidth}px`);

        if (animateConditionally) {
          if (announcementCount === 1 && totalWidth <= containerWidth) {
            shouldAnimate = false;
          }
        }

        if (shouldAnimate) {
          inner.classList.add("animate-marquee");
        } else {
          inner.classList.remove("animate-marquee");
        }
      });
    };

    calculate();

    const resizeObserver = new ResizeObserver(calculate);
    resizeObserver.observe(scroller);
    resizeObserver.observe(inner);

    window.addEventListener("load", calculate);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("load", calculate);
    };
  }, [mounted, announcementsData, animateConditionally]);

  const renderAnnouncement = (announcement: Announcement, index: number) => {
    return (
      <li
        key={announcement.id ?? index}
        className="whitespace-nowrap"
        role="listitem"
      >
        {announcement.parts.map((part, i) => {
          const className = `${part.highlight ? "text-default" : ""} tracking-[1.2px] md:tracking-[0.26px]`;
          const trimmed = part.text.trimEnd();
          const trailingSpace = part.text.slice(trimmed.length);

          if (part.url) {
            return (
              <span key={i}>
                <Link
                  href={part.url}
                  target={part.target === "_blank" ? "_blank" : undefined}
                  rel={
                    part.target === "_blank" ? "noopener noreferrer" : undefined
                  }
                  className={`${className} underline`}
                >
                  {trimmed}
                </Link>
                {trailingSpace}
              </span>
            );
          }

          return (
            <span key={i} className={className}>
              {part.text}
            </span>
          );
        })}
      </li>
    );
  };

  return (
    <section className="bg-bgPrimary w-full">
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center py-2!">
        <div
          role="region"
          aria-label="Announcements"
          ref={scrollerRef}
          className={`scroller ${fullWidth ? "col-span-3" : "col-start-2"} w-full justify-self-center overflow-hidden text-xs leading-3.5 font-medium md:text-[13px]/4`}
        >
          {announcements?.length ? (
            <ul className="scroller__inner tag-list animate-marquee flex list-none gap-8 whitespace-nowrap">
              {announcements.map(renderAnnouncement)}
            </ul>
          ) : (
            <ul className="scroller__inner flex h-4 list-none gap-8 whitespace-nowrap"></ul>
          )}
        </div>

        {contact && <SupportLinks contact={contact} />}
      </div>
    </section>
  );
}

function SupportLinks({
  contact,
}: {
  contact:
    | {
        [key: string]: string | { url: string; alt?: string };
      }
    | null
    | undefined;
}) {
  if (!contact) return null;

  const email = typeof contact.email === "string" ? contact.email : "";
  const email_link =
    typeof contact.email_link === "string" ? contact.email_link : "";
  const contactText =
    typeof contact.contact === "string" ? contact.contact : "";
  const contact_link =
    typeof contact.contact_link === "string" ? contact.contact_link : "";
  const icon = typeof contact.icon === "object" ? contact.icon : null;

  return (
    <div className="col-start-3 hidden items-center justify-self-end pl-5 text-[13px]/4 opacity-80 md:flex">
      <Link
        href={`mailto:${email}`}
        className="flex items-center gap-1.5 hover:underline"
      >
        {icon?.url && (
          <div className="h-3.5 w-3.5">
            <img src={icon.url} alt={icon.alt || ""} aria-hidden={!icon.alt} />
          </div>
        )}
        <span className="tracking-[0.26x] md:text-[14px]! md:leading-[16.8px] md:tracking-[0.56px]">
          {email}
        </span>
      </Link>

      <span className="mx-3 opacity-50">|</span>

      <Link
        href={contact_link}
        className="tracking-[0.26x] whitespace-nowrap hover:underline md:text-[14px]! md:leading-[16.8px] md:tracking-[0.56px]"
      >
        {contactText}
      </Link>
    </div>
  );
}
