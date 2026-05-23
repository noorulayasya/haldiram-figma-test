"use client";

import { useAtom } from "jotai";
import { selectedQuantityAtom } from "@/store/quantityAtom";
import MediaGalleryThumbnailSwiper from "@/components/Slider/ModalGalleryThumbnailSwiper";

const GalleryWithVariant = ({ heading, defaultImages }: any) => {
  const [selectedQuantity] = useAtom(selectedQuantityAtom);

  const variantImages = selectedQuantity?.images ?? [];

  const finalImages = variantImages.length > 0 ? variantImages : defaultImages;

  return <MediaGalleryThumbnailSwiper heading={heading} media={finalImages} />;
};

export default GalleryWithVariant;
