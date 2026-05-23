import React from "react";
import { ImageCardProps } from "@/types/types";

const ImageComp: React.FC<ImageCardProps> = ({ src, alt, className = "" }) => {
  if (!src) return null;
  return (
    <div className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
};

export default ImageComp;
