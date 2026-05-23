"use client";
import { useAtomValue } from "jotai";
import { isCartLoadingAtom } from "@/store/cart";

export default function GlobalCartLoader() {
  const isLoading = useAtomValue(isCartLoadingAtom);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[999] flex cursor-wait items-center justify-center bg-white/30 backdrop-blur-[2px]">
      <div className="border-primary h-10 w-10 animate-spin rounded-full border-4 border-t-transparent"></div>
    </div>
  );
}
