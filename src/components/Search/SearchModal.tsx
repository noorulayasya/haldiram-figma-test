"use client";

import { useEffect, useRef, useState } from "react";
import { X, Search, ArrowLeft } from "lucide-react";
import ProductCard from "./ProductCard";
import { searchBestSellingHampers } from "@/services/searchBestSellingHamper.service";
import { useApi } from "@/hooks/useApi";
import { headerGlobalSearch } from "@/services/headerGlobalSearch.service";
import { Product } from "@/types/types";

export default function SearchModal({ onClose }: { onClose: () => void }) {
  const [searchInput, setSearchInput] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [initialProducts, setInitialProducts] = useState<Product[]>([]);
  const [bestsellingHandle, setBestsellingHandle] = useState<string | null>(
    null
  );
  const [products, setProducts] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  /* -------- Load recent searches -------- */
  useEffect(() => {
    const stored = localStorage.getItem("RECENT_SEARCHES_KEY");
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (!anchor) return;

      if (!modalRef.current?.contains(anchor)) return;

      const isNewTab =
        anchor.target === "_blank" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.button === 1;

      if (!isNewTab) {
        onClose();
      }
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  /* -------- Save recent searches -------- */
  const saveRecentSearch = (value: string) => {
    const updated = [value, ...recentSearches.filter((s) => s !== value)].slice(
      0,
      5
    );
    setRecentSearches(updated);
    localStorage.setItem("RECENT_SEARCHES_KEY", JSON.stringify(updated));
  };

  /* -------- API CALL -------- */
  const { data, loading } = useApi(searchBestSellingHampers, {
    immediate: true,
  });

  const globalSearchApi = useApi(headerGlobalSearch, { immediate: false });

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    saveRecentSearch(searchInput.trim());
    const res = await globalSearchApi.execute(searchInput.trim());
    setProducts(res.slice(0, 9));
  };

  useEffect(() => {
    const apiProducts = data?.collection?.products?.nodes.slice(0, 9) ?? [];

    setBestsellingHandle(data?.collection?.handle ?? null);
    setProducts(apiProducts);
    setInitialProducts(apiProducts);
  }, [data]);

  useEffect(() => {
    if (searchInput === "") {
      setProducts(initialProducts);
    }
  }, [searchInput, initialProducts]);
  return (
    <>
      {/* Backdrop (desktop only) */}
      <div className="fixed inset-0 z-40 hidden md:block" onClick={onClose} />

      {/* Modal */}
      <div
        ref={modalRef}
        className="absolute top-0 left-0 z-50 w-full bg-white md:rounded-xl md:border md:border-zinc-200 md:shadow-xl"
      >
        {/* -------- Mobile Header -------- */}
        <div className="flex items-center gap-3 px-4 py-3 shadow-sm lg:hidden">
          <button className="cursor-pointer" onClick={onClose}>
            <ArrowLeft />
          </button>

          <div className="flex flex-1 items-center rounded-lg bg-zinc-100 px-4 py-2">
            <Search
              className="text-gray-400"
              // size={18}
              onClick={handleSearch}
            />
            <input
              type="text"
              placeholder="Search For Anything..."
              className="ml-4 w-full bg-transparent text-sm outline-none"
              autoFocus
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            {searchInput && (
              <button
                className="cursor-pointer"
                onClick={() => {
                  setSearchInput("");
                  setProducts(initialProducts);
                }}
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* -------- Desktop Search Input -------- */}
        <div className="m-2 hidden items-center rounded-lg bg-zinc-100 px-6 py-2 lg:flex">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search For Anything..."
            className="w-full bg-transparent text-sm outline-none"
            autoFocus
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <div className="cursor-pointer">
            <Search
              className="mr-0.5 text-[#1E1E1E]"
              size={22.25}
              onClick={handleSearch}
            />
          </div>
        </div>

        {/* Content Scroll */}
        <div className="no-scrollbar h-[calc(100vh-98px)] overflow-y-auto pt-4 max-md:bg-[#FFF6EC] lg:h-full lg:max-h-[624px]!">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="px-4 pb-12.25 md:pb-2 lg:px-6 lg:pb-6">
              <p className="mb-2 text-sm text-gray-500">Recent Searches</p>
              <div className="divide-y divide-zinc-200">
                {recentSearches.map((item) => (
                  <div
                    key={item}
                    className="relative flex cursor-pointer items-center justify-between py-3"
                    onClick={() => {
                      setSearchInput(item);
                      if (window.innerWidth >= 1024) {
                        inputRef.current?.focus();
                      }
                      globalSearchApi.execute(item).then((res) => {
                        setProducts(res.slice(0, 9));
                      });
                    }}
                  >
                    <span className="text-sm font-medium">{item}</span>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const updated = recentSearches.filter(
                          (s) => s !== item
                        );
                        setRecentSearches(updated);
                        localStorage.setItem(
                          "RECENT_SEARCHES_KEY",
                          JSON.stringify(updated)
                        );
                      }}
                      className="absolute right-0 z-2 flex h-7 w-7 cursor-pointer items-center justify-center"
                    >
                      <X size={16} className="text-gray-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bestselling Hampers */}
          <div className="px-4 pt-12.25 pb-4 md:p-4 lg:p-6">
            <p className="mb-4 text-[15px]! text-[#797979]">
              {products === initialProducts
                ? "Bestselling Products"
                : "Search Products"}
            </p>

            <div className="">
              {loading ? (
                <p className="text-sm text-gray-500">Loading products...</p>
              ) : products?.length > 0 ? (
                <div className="w-full md:min-w-0">
                  <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {products.map((product: Product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        bestsellingHandle={bestsellingHandle}
                      />
                    ))}
                  </div>
                </div>
              ) : searchInput ? (
                <p className="text-sm text-gray-500">
                  No products available for "{searchInput}"
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
