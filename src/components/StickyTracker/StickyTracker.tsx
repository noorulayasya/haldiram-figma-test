"use client";

import { useEffect, useRef, useState } from "react";
import PackSelectorSticky from "../PackSelectorSticky/PackSelectorSticky";

export default function StickyTracker({ children, quantityOption }: any) {
  const productRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const [open, setOpen] = useState(false);

  const OFFSET = 130;

  useEffect(() => {
    const handleScroll = () => {
      if (!productRef.current) return;

      const rect = productRef.current.getBoundingClientRect();

      if (rect.top <= OFFSET) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
        setOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div ref={productRef}>{children}</div>

      <div
        className={`fixed bottom-0 left-0 z-40 w-full transform transition-transform duration-300 ${
          showSticky ? "translate-y-0" : "translate-y-full"
        } shadow-[0_-4px_10px_rgba(0,0,0,0.15)]`}
      >
        <PackSelectorSticky
          selectOption={quantityOption}
          open={open}
          setOpen={setOpen}
        />
      </div>
    </>
  );
}
