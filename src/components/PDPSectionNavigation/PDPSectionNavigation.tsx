"use client";

import React, { useEffect, useRef, useState } from "react";
import Button from "../Button/Button";
import { PDPNavProps } from "@/types/types";

export default function PDPNav({ sections, className = "" }: PDPNavProps) {
  const [active, setActive] = useState<string | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const blockObserver = useRef(false);

  /*  Initial active tab */
  useEffect(() => {
    if (!sections.length || active) return;

    const firstVisible = sections.find((s) => s.visible && !s.disabled);

    if (firstVisible) {
      setActive(firstVisible.id);
    }
  }, [sections, active]);

  /*  Scroll handler */

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    blockObserver.current = true;

    const navHeight = navRef.current?.offsetHeight ?? 0;

    const elementTop = el.offsetTop;
    const elementHeight = el.offsetHeight;
    const viewportHeight = window.innerHeight;

    const scrollPosition =
      elementTop - navHeight - (viewportHeight / 2 - elementHeight / 2);

    window.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });

    setActive(id);

    window.dispatchEvent(
      new CustomEvent("pdp-nav-change", { detail: { sectionId: id } })
    );

    setTimeout(() => {
      blockObserver.current = false;
    }, 300);
  };

  /*  Intersection Observer */
  useEffect(() => {
    if (!sections.length) return;

    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !blockObserver.current) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: `-${
          (navRef.current?.offsetHeight || 70) + 20
        }px 0px -40% 0px`,
        threshold: 0.3,
      }
    );

    sections.forEach((sec) => {
      if (!sec.visible || sec.disabled) return;
      const el = document.getElementById(sec.id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav
      ref={navRef}
      aria-label="Product detail navigation"
      className={`sticky top-26 z-40 bg-[#FFF6EC] ${className}`}
    >
      <ul
        role="tablist"
        className="no-scrollbar flex gap-2 overflow-x-auto p-4"
      >
        {sections
          .filter((s) => s.visible)
          .map((section) => {
            const isActive = active === section.id;
            const isDisabled = section.disabled;

            return (
              <li key={section.id} role="presentation">
                <Button
                  variant={isActive ? "primary" : "secondary"}
                  active={isActive}
                  disabled={isDisabled}
                  aria-selected={isActive}
                  aria-disabled={isDisabled}
                  onClick={(e?: React.MouseEvent) => {
                    e?.preventDefault();
                    if (!isDisabled) {
                      scrollToSection(section.id);
                    }
                  }}
                  className="px-3 py-2 text-[12px] text-nowrap uppercase md:px-0 md:py-0"
                >
                  {section.label}
                </Button>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
