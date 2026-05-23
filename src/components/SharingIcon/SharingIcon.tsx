"use client";

import img from "../../../public/Assets/share.svg";
import React, { useEffect, useState } from "react";

interface ShareButtonProps {
  heading?: string;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ heading, className }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, []);

  const shareCustom = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (isSharing) return;

    setIsSharing(true);

    try {
      if (navigator.share) {
        await navigator.share({
          title: heading,
          text: heading,
          url: shareUrl,
        });
      } else {
        alert("Sharing not supported");
      }
    } catch (err) {
      console.error("SHARE ERROR :: ", err);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="flex rounded-xl border-2 border-[#AF431D] bg-white p-2.5">
      <button
        className="flex h-6 w-6 cursor-pointer"
        onClick={shareCustom}
        disabled={isSharing}
      >
        <img
          className="h-full w-full object-contain"
          src={img.src}
          alt="share-icon"
        />
      </button>
    </div>
  );
};

export default ShareButton;
