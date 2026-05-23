"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: {
    title: string;
    url: string;
  }[];
}

export default function GiftDropdown({ isOpen, onClose, items }: Props) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !items?.length) return null;

  return (
    <div
      ref={dropdownRef}
      role="menu"
      aria-label="Start a Gift Menu"
      className="absolute top-[-10] z-50 mt-2 w-64 overflow-hidden rounded-xl bg-white shadow-lg"
    >
      <ul className="py-2">
        {items.length ? (
          items.map((item, index) => (
            <li key={index}>
              <Link
                href={item.url}
                role="menuitem"
                tabIndex={0}
                className="block px-4 py-3 text-gray-800 transition hover:bg-[#FFF6EC]"
                onClick={onClose}
              >
                {item.title}
              </Link>
            </li>
          ))
        ) : (
          <li className="px-4 py-3 text-gray-400">No gifts available</li>
        )}
      </ul>
    </div>
  );
}
