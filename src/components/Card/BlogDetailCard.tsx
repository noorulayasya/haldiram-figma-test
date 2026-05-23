"use client";

import { BlogDetailCardData } from "@/types/types";
import { ArrowUpRight, Play, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Badge from "../Badge/Badge";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

export default function BlogDetailCard({
  data,
  activeTab,
  isLayout = "vertical",
  imageContainer,
  className = "",
  titleContainer,
  dateContainer = "",
  titleClass,
  badgeclassName,
  descriptionClass,
}: {
  data: BlogDetailCardData;
  activeTab: string;
  isLayout?: "horizontal" | "vertical";
  imageContainer?: string;
  className?: string;
  titleContainer?: string;
  dateContainer?: string;
  titleClass?: string;
  badgeclassName?: string;
  descriptionClass?: string;
}) {
  const [openVideo, setOpenVideo] = useState(false);
  const router = useRouter();


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenVideo(false);
      }
    };

    if (openVideo) {
      document.addEventListener("keydown", handleEsc);
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [openVideo]);

  return (
    <>
      <div
        onClick={() => router.push(`/Blog/${data.blog}/${data.handle}`)}
        className={`h-full w-full cursor-pointer gap-4 overflow-hidden rounded-xl border border-[#D0622354] md:pb-0 ${
          isLayout === "horizontal"
            ? "flex items-start"
            : "flex flex-col"
        } ${className}`}
      >
        <div
          className={`relative overflow-hidden ${
            isLayout === "horizontal"
              ? "w-[140px] shrink-0 self-stretch"
              : "w-full"
          }`}
        >
          <Badge
            label={data.category?.[0]}
            variant="category"
            className={`absolute top-2.5 right-2.75 z-[20] rounded-[4px]! bg-[#FFE5C7] ${badgeclassName} `}
          />

          <img
            src={data?.image}
            alt={data.title}
            className={`${isLayout === 'horizontal' ? '' : 'h-full w-full object-cover'}`}
          />
        </div>

        <div
          className={`flex h-full flex-1 flex-col gap-[8px] py-[12px] md:p-[16px] ${titleContainer}`}
        >
          <span
            className={`text-[10px] text-[#00000073] uppercase ${dateContainer}`}
          >
            {new Date(data.date).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </span>

          <p
            style={{ fontFamily: "var(--font-rumelaz), serif" }}
            className={
              titleClass
                ? titleClass
                : "line-clamp-2 text-[16px] text-[#1E1E1E] md:text-[24px]"
            }
          >
            {data.title}
          </p>

          <p
            className={
              descriptionClass
                ? descriptionClass
                : "line-clamp-2 text-[15px] text-[#797979] md:text-[18px]"
            }
          >
            {data.description}
          </p>

          <div className="mt-auto flex items-center gap-2 text-[15px] text-[#AF431D] underline decoration-[#AF431D] decoration-2 underline-offset-2">
            {activeTab === "our-recipes" && (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenVideo(true);
                }}
                className="relative z-20 flex cursor-pointer items-center max-[415px]:text-[11px]! max-[338px]:text-[9px]! max-[338px]:whitespace-nowrap"
              >
                Play Video <Play size={14} className="max-[415px]:w-3" />
              </button>
            )}

            <Link
              href={`/Blog/${data.blog}/${data.handle}`}
              onClick={(e) => e.stopPropagation()}
              className="flex items-center text-[15px]! underline decoration-[#AF431D] decoration-2 underline-offset-2 max-[415px]:text-[11px]! max-[338px]:text-[9px]! max-[338px]:whitespace-nowrap lg:gap-1"
            >
              Read Now <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {openVideo &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setOpenVideo(false)}
          >
            <div
              className="relative w-full max-w-[800px] rounded-[12px] bg-white p-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenVideo(false);
                }}
                className="absolute -top-10 right-0 cursor-pointer text-white"
              >
                <X size={40} />
              </button>

              <iframe
                src={data?.videoUrl
                  ?.replace("youtu.be/", "www.youtube.com/embed/")
                  ?.replace("watch?v=", "embed/")}
                title="YouTube video"
                allowFullScreen
                className="aspect-video w-full rounded-[10px]"
              ></iframe>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}