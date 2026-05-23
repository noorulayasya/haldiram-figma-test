// @ts-nocheck

"use client";

import { useEffect, useRef, useState } from "react";
import { useAtom } from "jotai";
import { Search } from "lucide-react";
import Link from "next/link";
import CartSidebar from "@/components/CartSideBar/CartSideBar";
import SearchModal from "@/components/Search/SearchModal";
import GiftDropdown from "@/components/Header/DesktopHeader/HeaderGiftDropDown";
import { cartAtom } from "@/store/cart";
import MegaMenu from "./HeaderMegaMenu";
import get from "lodash/get";
import map from "lodash/map";
import useCustomer from "@/hooks/useCustomer";
import { truncateStringData } from "@/utils/truncate.util";
import { usePathname, useRouter } from "next/navigation";
import logOutAtom from "@/store/logoutAtoms";

export default function DesktopHeader({
  data,
  isMounted,
  loginUser,
  siteCopy,
}: {
  data: any;
  isMounted: boolean;
  loginUser: any;
  siteCopy: any;
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showLogout, setShowLogOut] = useState<boolean>(false);
  const [loginCustomer, setLoginCustomer] = useState<any>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isLoggingOut, setIslogginOut] = useState<boolean>(false);

  const menuItems = get(data, "menu.items", []);
  const bottomLinksItems = get(data, "bottomLinks.items", []);

  const StartAGift = get(data, "startAGift", {});

  const [cart] = useAtom(cartAtom);

  // Logic: Use isMounted to decide if we show the quantity from localStorage
  const totalQuantity = isMounted ? (cart?.totalQuantity ?? 0) : 0;

  // destructure the userInfo
  const { email, firstName, lastName, id } = loginUser || {};
  const router = useRouter();
  const closeAll = () => {
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsGiftOpen(false);
  };

  const handleGiftToggle = () => {
    closeAll();
    setIsGiftOpen((prev) => !prev);
  };

  const handleCartOpen = () => {
    closeAll();
    setIsCartOpen(true);
  };

  const handleSearchOpen = () => {
    closeAll();
    setIsSearchOpen(true);
  };

  const [userLogIn, setUserLogIn] = useAtom<any>(logOutAtom);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowLogOut(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setShowLogOut(false);
    setIsCartOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const data = localStorage.getItem("customer");

    if (data) {
      setLoginCustomer(JSON.parse(data));
      setUserLogIn(JSON.parse(data));
    } else {
      setLoginCustomer(null);
    }
  }, []);

  const handlelogOut = () => {
    setShowLogOut(false);
    router.push("/logout");
  };

  return (
    <>
      {/* ================= TOP HEADER ================= */}
      <div className="border-b-default border-b-4 bg-white">
        <div className="max-width-container mx-auto py-3.5!">
          <div className="flex items-center gap-6">
            <Link
              href={"/"}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img
                src={data?.logo?.url ? data?.logo?.url : "/Assets/Logo.png"}
                alt="Haldirams Logo"
                className="h-17!"
              />
            </Link>

            {StartAGift?.items && (
              <div className="relative">
                <button
                  onClick={handleGiftToggle}
                  className="text-primary flex w-max cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-[16px] font-normal tracking-[0.64px] whitespace-nowrap hover:bg-[#FFF6EC]"
                >
                  <img
                    src={"/Assets/3dots_icon_options.svg"}
                    alt=""
                    className="h-4"
                  />
                  {StartAGift.title}
                </button>
                <GiftDropdown
                  isOpen={isGiftOpen}
                  onClose={() => setIsGiftOpen(false)}
                  items={StartAGift.items || []}
                />
              </div>
            )}

            {/* Search */}
            <div className={`relative mr-10 flex-1 xl:mr-25`}>
              <div
                className="flex cursor-pointer items-center rounded-lg bg-zinc-100 px-8 py-2"
                onClick={handleSearchOpen}
              >
                <input
                  type="text"
                  placeholder="Search For Anything..."
                  className="mr-5 w-full cursor-pointer border-r border-r-[#797979]/8 bg-transparent text-sm tracking-[0.56px] text-[#1E1E1E] outline-none"
                  readOnly
                />
                <Search className="mr-0.5 text-[#1E1E1E]" size={22.25} />
              </div>
              {isSearchOpen && (
                <SearchModal onClose={() => setIsSearchOpen(false)} />
              )}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-6">
              <div className="relative flex items-center justify-center gap-1 focus:ring-2 focus:ring-[#751e00] focus:outline-none">
                <div
                  ref={dropdownRef}
                  tabIndex={0}
                  role="button"
                  aria-label="Open user menu"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setShowLogOut((prev) => !prev);
                    }
                    if (e.key === "Escape") {
                      setShowLogOut(false);
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " ") {
                      e.preventDefault();
                      setShowLogOut((prev) => !prev);
                    }
                  }}
                  onClick={() => setShowLogOut((prev) => !prev)}
                  className="relative flex cursor-pointer items-center justify-center"
                >
                  <img
                    className="object-contain"
                    src={"/Assets/user.svg"}
                    alt="User"
                  />

                  {/* Greeting with firstName if available */}
                  {firstName && (
                    <div className="ml-1 flex flex-col leading-4 text-[#751e00]">
                      <span className="block">Hello,</span>
                      <span className="capitalize">
                        {truncateStringData(firstName, 5)}
                      </span>
                    </div>
                  )}

                  {/* Dropdown */}
                  {showLogout && (
                    <div
                      className={`absolute top-full right-0 z-50 mt-1 flex h-12.5 items-center rounded-md border border-gray-300 bg-white px-5 py-4 shadow-md hover:bg-[#FFF6EC] ${
                        userLogIn ? "top-[20px] right-[-20px]" : "right-[-20px]"
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {userLogIn ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handlelogOut(); // clears localStorage and user state
                            setShowLogOut(false); // close dropdown immediately
                          }}
                          className="cursor-pointer border-none font-normal text-[#1E1E1E] outline-none hover:text-[#751e00]"
                        >
                          LogOut
                        </button>
                      ) : (
                        <Link
                          href="/login"
                          onClick={() => setShowLogOut(false)} // close dropdown on login click
                          className="font-normal text-[#1E1E1E] hover:text-[#751e00]"
                        >
                          LogIn
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="relative">
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="Open shopping cart"
                  onClick={handleCartOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleCartOpen();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " ") {
                      e.preventDefault();
                      handleCartOpen();
                    }
                  }}
                  className="h-5.5 w-5.5 cursor-pointer"
                >
                  <img
                    className="h-full w-full object-contain"
                    src={"/Assets/shopping-bag.svg"}
                    alt="Cart"
                  />
                </div>

                {totalQuantity >= 0 && (
                  <span
                    tabIndex={0}
                    role="button"
                    aria-label="Open shopping cart"
                    onClick={handleCartOpen}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleCartOpen();
                      }
                    }}
                    onKeyUp={(e) => {
                      if (e.key === " ") {
                        e.preventDefault();
                        handleCartOpen();
                      }
                    }}
                    className="absolute -top-3 -right-3 flex h-5.5 min-w-[1.4rem] cursor-pointer items-center justify-center rounded-full bg-[#D06223] px-1.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#751e00]"
                  >
                    {totalQuantity}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= dropdown header  ================= */}
      <div className="bg-[#FFFFFF]">
        <div className="max-width-container relative">
          {!data ? (
            //SKELETON SHIMMER
            <div className="mx-auto flex items-center justify-between gap-5 px-10 md:px-0 md:py-1.5">
              {/* LEFT MENU SKELETON */}
              <div className="flex items-center gap-8">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="animate-shimmer h-4 w-20 rounded bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200"
                  />
                ))}
              </div>

              {/* RIGHT SIDE SKELETON */}
              <div className="flex gap-6">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="animate-shimmer h-4 w-16 rounded bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200"
                  />
                ))}
              </div>
            </div>
          ) : (
            <nav className="mx-auto flex items-center justify-between gap-5 px-10 text-[15px]! leading-[128%] font-normal tracking-[4%] text-[#1E1E1E] md:px-0 md:py-1.5">
              <div className="relative flex items-center gap-8">
                {map(menuItems, (item: any) => {
                  const hasChildren = item.items && item.items.length > 0;
                  const hasSubChildren =
                    hasChildren &&
                    item.items.some(
                      (child: any) => child.items && child.items.length > 0
                    );

                  return (
                    <div
                      key={item.title}
                      className="relative"
                      onMouseEnter={() => setOpenMenu(item.title)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            onClick={() =>
                              setOpenMenu(
                                openMenu === item.title ? null : item.title
                              )
                            }
                            className="flex w-max cursor-pointer items-center justify-center gap-1 text-[15px]/4.5 whitespace-nowrap text-[#1E1E1E]"
                          >
                            {item.title}
                            <img
                              src={"/Assets/sharp-arrow-drop-down.svg"}
                              alt="arrow-drop"
                              className={`w-full max-w-5 transition-transform duration-300 ${
                                openMenu === item.title
                                  ? "rotate-180"
                                  : "rotate-0"
                              }`}
                            />
                          </button>

                          {hasSubChildren ? (
                            <MegaMenu
                              isOpen={openMenu === item.title}
                              tabs={map(item.items, (tab: any) => ({
                                id: tab.title
                                  .toLowerCase()
                                  .replace(/\s+/g, "-"),
                                title: tab.title,
                                cards: map(tab.items, (card: any) => {
                                  const isSeeAllHampers =
                                    card.title
                                      ?.toLowerCase()
                                      .replace(/\s+/g, "-") ===
                                    "see-all-hampers";

                                  return {
                                    title: card.title,
                                    image: card.image,
                                    href: isSeeAllHampers
                                      ? "/HamperListPage"
                                      : card.url?.replace("undefined", ""),
                                    isFeatured: isSeeAllHampers,
                                  };
                                }),
                              }))}
                            />
                          ) : (
                            <div
                              className={`absolute top-full left-0 z-50 w-48 border border-gray-100 bg-white py-2 text-[15px]/4.5 text-[#1E1E1E] shadow-lg transition-all duration-200 ease-out ${
                                openMenu === item.title
                                  ? "visible translate-y-0 opacity-100"
                                  : "pointer-events-none invisible -translate-y-2 opacity-0"
                              }`}
                            >
                              {map(item.items, (subItem: any) => (
                                <Link
                                  key={subItem.title}
                                  href={subItem.url}
                                  className="block px-4 py-2"
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.url}
                          className="w-max text-[15px]! leading-[128%] font-normal tracking-[4%] whitespace-nowrap text-[#0E0E0E]"
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* RIGHT SIDE */}
              <div className="no-scrollbar flex max-w-[35%] gap-8 overflow-x-auto">
                {map(bottomLinksItems, (item: any, index: number) => (
                  <Link
                    key={index}
                    href={item.url}
                    className="w-max text-[14px]/4 whitespace-nowrap text-[#1E1E1E] opacity-80"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </div>

      <CartSidebar
        siteCopy={siteCopy}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <div
        onClick={() => setShowLogOut(false)}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 ease-in-out md:top-[130px] ${
          showLogout ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  );
}
