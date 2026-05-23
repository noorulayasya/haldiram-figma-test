"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { BreadcrumbProps, BreadcrumbItem } from "@/types/types";
import { truncateStringData } from "@/utils/truncate.util";

const formatLabel = (segment: string) => {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function Breadcrumb({
  items,
  linkColor = "#797979",
  activeColor = "#797979",
  separatorColor = "#797979",
  separator = "/",
  classPadding,
}: BreadcrumbProps) {
  const pathname = usePathname();

  const segmentMap: Record<string, { label: string; href?: string }> = {
    collection: { label: "Collection", href: "#" },
    product: { label: "Products", href: "/collection/products" },
  };

  const generatedItems: BreadcrumbItem[] =
    !items || items.length === 0
      ? [
          { label: "Home", href: "/" },
          ...pathname
            .split("/")
            .filter((segment) => segment && segment !== "collection")
            .map((segment, index, arr) => {
              const mapped = segmentMap[segment];
              const pathSegments = arr
                .slice(0, index + 1)
                .filter((s) => s !== "product");

              const defaultHref =
                pathSegments.length > 0
                  ? "/collection/" + pathSegments.join("/")
                  : "/collection";

              return {
                label: mapped?.label || formatLabel(segment),
                href: mapped?.href || defaultHref,
              };
            }),
        ]
      : items;

  return (
    <nav className={`w-full px-4 md:px-0 ${classPadding}`}>
      <ol className="flex w-full items-center">
        {generatedItems.map((item, index) => {
          const isLast = index === generatedItems.length - 1;

          return (
            <li
              key={index}
              className={`flex items-center ${isLast ? "min-w-0 flex-1" : "flex-shrink-0"}`}
            >
              {!isLast && item.href && item.href !== "#" ? (
                <Link
                  href={item.href}
                  className="text-[12px] leading-[100%] font-medium tracking-[6.4%] whitespace-nowrap md:text-[14px] md:leading-[150%] md:font-normal md:tracking-[2%]"
                  style={{ color: linkColor }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="block truncate text-[12px] leading-[100%] font-medium tracking-[6.4%] md:text-[14px] md:leading-[150%] md:font-normal md:tracking-[2%]"
                  style={{ color: activeColor }}
                  aria-current="page"
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span
                  className="mx-1 flex-shrink-0 text-[12px]"
                  style={{ color: separatorColor }}
                  aria-hidden="true"
                >
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
