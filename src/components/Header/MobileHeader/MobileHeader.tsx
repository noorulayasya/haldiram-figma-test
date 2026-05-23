"use client";

import SearchIcon from "../../../../public/Assets/search.svg";
import ShoppingBagIcon from "../../../../public/Assets/shopping-bag.svg";
// import WishlistIcon from "../../../../public/Assets/wishlist2.svg";

import { useEffect, useRef, useState } from "react";
import { X, Menu, ChevronDown, ChevronUp } from "lucide-react";
import { MenuItem } from "@/types/types";
import get from "lodash/get";
import map from "lodash/map";

import CartSidebar from "@/components/CartSideBar/CartSideBar";
import SearchModal from "@/components/Search/SearchModal";

import Image from "next/image";
import Link from "next/link";

import { useAtom } from "jotai";
import { cartAtom } from "@/store/cart";
import IconCard from "@/components/Card/IconCard";
import { mapToIconCardData } from "@/utils/mapToIconCardData";
import { usePathname, useRouter } from "next/navigation";
import { truncateStringData } from "@/utils/truncate.util";
import logOutAtom from "@/store/logoutAtoms";

export default function MobileHeader({
  data,
  isMounted,
  loginUser,
  socialData,
  siteCopy,
}: {
  data: any;
  isMounted: boolean;
  loginUser: any;
  socialData: any;
  siteCopy: any;
}) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [openSearch, setOpenSearch] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const [cart] = useAtom(cartAtom);
  const totalQuantity = isMounted ? (cart?.totalQuantity ?? 0) : 0;

  const menuItems = get(data, "menu.items", []);
  const bottomLinksItems = get(data, "bottomLinks.items", []);
  const mobileContact = get(data, "contact", []);

  const [loginCustomer, setLoginCustomer] = useState<any>(null);
  const [showLogout, setShowLogOut] = useState<boolean>(false);
  const { email, firstName, lastName, id } = loginUser || {};
  const [userLogIn, setUserLogIn] = useAtom<any>(logOutAtom);
  const [isLoggingOut, setIslogginOut] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    setOpen(false);
    setActiveMenu(null);
    setActiveSubMenu(null);
    setShowLogOut(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setActiveMenu(null);
      setActiveSubMenu(null);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const data = localStorage.getItem("customer");

    if (data) {
      setLoginCustomer(JSON.parse(data));
      setUserLogIn(JSON.parse(data));
    } else {
      setLoginCustomer(null);
    }
  }, []);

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

  const handlelogOut = () => {
    setShowLogOut(false);
    setOpen(false);

    router.push("/logout");
  };

  return (
    <div className="z-50 border-t-4 border-b border-t-[#D06223] border-b-[#D1D1D1] bg-white shadow-[0_2px_2px_0_rgba(0,0,0,0.12)]">
      {/* Top Bar */}
      <div className="relative flex items-center justify-between px-4 py-1 shadow-sm">
        <div className="flex items-center gap-3.5">
          <button className="cursor-pointer" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>

          <div className="h-6 w-6" onClick={() => setOpenSearch(true)}>
            <Image
              src={SearchIcon.src}
              alt="search icon"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
        </div>

        <Link
          href={"/"}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Image
            src={data?.logo?.url ? data?.logo?.url : "/Assets/Logo.png"}
            alt="Haldirams"
            width={135}
            height={64}
            className="max-h-17.5 object-contain"
          />
        </Link>

        {/* apply logout and login buton */}
        <div className="flex items-center gap-2.5">
          <div
            ref={dropdownRef}
            onClick={() => setShowLogOut((prev) => !prev)}
            className="relative z-50 flex items-center justify-center gap-1"
          >
            <div className="h-6 w-6">
              <Image
                src={"/Assets/user.svg"}
                alt="user icon"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>
            <div className="hidden flex-col leading-[16px] text-[#751e00] md:flex">
              {firstName && (
                <>
                  <span className="block">hello,</span>
                  <span>{truncateStringData(firstName, 5)}</span>
                </>
              )}
            </div>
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

          {/* wishlist Icon */}
          {/* <div className="h-6 w-6 cursor-pointer">
            <Image
              src={WishlistIcon.src}
              alt="wishlist icon"
              width={24}
              height={24}
              className="object-contain"
            />
          </div> */}

          {/* Cart Icon */}
          <div className="relative">
            <div
              onClick={() => setIsCartOpen(true)}
              className="h-6 w-6 cursor-pointer"
            >
              <Image
                src={ShoppingBagIcon.src}
                alt="shopping bag icon"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>

            {totalQuantity >= 0 && (
              <span
                onClick={() => setIsCartOpen(true)}
                className="absolute -top-3 -right-3 flex h-5.5 min-w-[1.4rem] cursor-pointer items-center justify-center rounded-full bg-[#D06223] px-1.5 text-xs text-white"
              >
                {totalQuantity}
              </span>
            )}
          </div>
        </div>

        {openSearch && <SearchModal onClose={() => setOpenSearch(false)} />}
      </div>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 top-[107px] z-40 overflow-y-auto bg-white">
          <nav className="border-t border-[#00000029]">
            {/* Primary Menu Items */}
            {map(menuItems, (item: MenuItem) => {
              const isOpen = activeMenu === item?.title;
              const hasChildren = item?.items && item?.items?.length > 0;

              return (
                <div key={item.title} className="border-b border-b-gray-200">
                  {hasChildren ? (
                    <button
                      onClick={() => setActiveMenu(isOpen ? null : item.title)}
                      className="flex w-full cursor-pointer items-center justify-between px-6 py-4.5 text-[18px]/7"
                    >
                      {item.title}
                      {isOpen ? (
                        <ChevronUp size={28} />
                      ) : (
                        <ChevronDown size={28} />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={item.url || "#"}
                      className="block w-full px-6 py-4.5 text-[18px]/7 text-[#1E1E1E]"
                    >
                      {item.title}
                    </Link>
                  )}

                  {isOpen && hasChildren && (
                    <div className="bg-[#FFF8F0]">
                      {map(item.items, (child) => {
                        const isSubOpen = activeSubMenu === child.title;

                        const hasSubChildren =
                          child.items && child.items.length > 0;

                        const IconCardData = hasSubChildren
                          ? mapToIconCardData(child?.items)
                          : [];

                        return (
                          <div
                            key={child.title}
                            className="mx-6 border-b border-gray-200 last:border-none"
                          >
                            {hasSubChildren ? (
                              <button
                                onClick={() =>
                                  setActiveSubMenu(
                                    isSubOpen ? null : child.title
                                  )
                                }
                                className="flex w-full cursor-pointer items-center justify-between px-1 py-3 text-[16px]"
                              >
                                {child.title}
                                {isSubOpen ? (
                                  <ChevronUp size={18} />
                                ) : (
                                  <ChevronDown size={18} />
                                )}
                              </button>
                            ) : (
                              <Link
                                href={child.url || "#"}
                                className="block w-full px-1 py-3 text-[16px] text-[#1E1E1E]"
                              >
                                {child.title}
                              </Link>
                            )}

                            {isSubOpen && hasSubChildren && (
                              <div className="flex flex-wrap gap-4 px-1 pb-4">
                                {IconCardData.length > 0 ? (
                                  IconCardData.map((subItem, index) => (
                                    <IconCard
                                      key={index}
                                      data={subItem}
                                      hasOutline={true}
                                      outlineColor="#FFF6EC"
                                      extraTitleClass="w-min"
                                      extraClass="gap-2"
                                      extraImageContainerClass="mb-0!"
                                      customSize="w-[64px] h-[64px]"
                                    />
                                  ))
                                ) : (
                                  <p className="px-1 text-sm text-gray-400 italic">
                                    No items available
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Links Section */}
            <div className="mt-8 space-y-2.5">
              {map(bottomLinksItems, (item: MenuItem) => (
                <Link
                  key={item.title}
                  href={item.url}
                  className="block px-6 text-[16px]/6.25 text-[#1E1E1E] opacity-80"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-start justify-between px-6 py-8 max-[375px]:flex-col max-[375px]:gap-3">
              <div className="flex gap-4">
                {map(socialData, (item, index) => (
                  <Link
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={index}
                    className="h-4.5 w-4.5"
                  >
                    <Image
                      src={item.icon}
                      alt="social"
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </Link>
                ))}
              </div>

              {/* SUPPORT EMAIL */}
              <div>
                {mobileContact?.email && (
                  <Link
                    href={mobileContact.email_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[14px] leading-[120%] font-normal tracking-[4%] text-[#1E1E1E] opacity-90 hover:underline"
                  >
                    {mobileContact?.icon?.url && (
                      <div className="h-4.5 w-4.5 shrink-0">
                        <img
                          src={mobileContact.icon.url}
                          alt={mobileContact.icon.altText ?? "Email Icon"}
                          width={18}
                          height={18}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    {mobileContact.email}
                  </Link>
                )}
              </div>
            </div>
          </nav>
        </div>
      )}
      {/* Cart Sidebar */}
      <CartSidebar
        siteCopy={siteCopy}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <div
        onClick={() => setShowLogOut(false)}
        className={`fixed inset-x-0 top-[112px] bottom-0 z-40 bg-black/20 transition-opacity duration-300 ease-in-out ${
          showLogout ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </div>
  );
}
