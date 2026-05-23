"use client";

import img from "../../../public/Assets/shareblog.svg";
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
    <div className="flex bg-white">
      <button
        className="flex h-4 w-4 cursor-pointer md:h-7 md:w-7"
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
