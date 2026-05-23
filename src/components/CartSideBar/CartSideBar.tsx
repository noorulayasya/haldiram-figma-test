"use client";

import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAtom } from "jotai";
import { cartAtom } from "@/store/cart";
import { useAddToCart } from "@/hooks/useAddToCart";
import SwiperWrapper from "../Slider/SwiperWrapper";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import CommonProductCard from "../Card/CommonProductCard";
import { cartRecommendedProducts } from "@/services/cart/cartRecommendedProducts.service";
import { commonProductsMapper } from "@/utils/commonProductsMapper";
import { truncateStringData } from "@/utils/truncate.util";

import { useSetAtom } from "jotai";
import { fetchCart } from "@/services/cart/getCart.service";
import { stockMapAtom } from "@/store/stockMap";
import { ensureCustomerCart } from "@/services/customerCart.service";

export default function CartSidebar({
  isOpen,
  onClose,
  siteCopy,
}: {
  isOpen: boolean;
  onClose: () => void;
  siteCopy: Record<string, string>;
}) {
  const setCart = useSetAtom(cartAtom);
  const [cart] = useAtom(cartAtom);
  const [stockMap, setStockMap] = useAtom(stockMapAtom);
  const [cartWarning, setCartWarning] = useState<string | null>(null);
  const { addToCart } = useAddToCart();

  const sheetRef = useRef<HTMLElement>(null);
  const startY = useRef(0);
  const currentY = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [prevBtn, setPrevBtn] = useState<HTMLButtonElement | null>(null);
  const [nextBtn, setNextBtn] = useState<HTMLButtonElement | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<any[]>([]);

  const cartItems = cart?.lines?.edges ?? [];
  const subtotal = cart?.cost?.subtotalAmount?.amount ?? "0";

  const formatPrice = (v: number) => v.toLocaleString("en-IN");

  const hasMounted = useRef(false);
  const prevLengthRef = useRef(0);

  useEffect(() => {
    const isInitialLoad = !hasMounted.current;
    const isFirstAddition = prevLengthRef.current === 0 && cartItems.length > 0;

    if (isInitialLoad || isFirstAddition) {
      const fetchRecs = async () => {
        const latestId =
          cartItems.length > 0
            ? cartItems[0]?.node?.merchandise?.product?.id
            : "gid://shopify/Product/7752803582029";

        if (latestId) {
          const res = await cartRecommendedProducts(latestId);
          const topPicksProducts = commonProductsMapper(
            res?.productRecommendations
          );
          setRecommendedProducts(topPicksProducts || []);
        }
      };

      fetchRecs();
    }

    hasMounted.current = true;
    prevLengthRef.current = cartItems.length;
  }, [cartItems.length]);

  useEffect(() => {
    async function initialSync() {
      if (
        typeof window !== "undefined" &&
        window.location.pathname === "/logout"
      )
        return;

      const token = localStorage.getItem("token");

      if (!token) {
        localStorage.removeItem("user-cart");
        return;
      }

      try {
        const activeId = await ensureCustomerCart(token);
        const freshCart = await fetchCart(activeId);

        if (freshCart) {
          setCart(freshCart);
          localStorage.setItem("user-cart", JSON.stringify(freshCart));
        }
      } catch (err) {
        console.error("Initial page refresh sync failed", err);
      }
    }

    initialSync();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    async function validateOnOpen() {
      if (
        typeof window !== "undefined" &&
        window.location.pathname === "/logout"
      )
        return;

      try {
        const token = localStorage.getItem("token");
        let activeId = cart?.id;

        if (token) {
          activeId = await ensureCustomerCart(token);
        }

        if (!activeId) return;

        const freshCartFromServer = await fetchCart(activeId);

        const res = await fetch("/api/validate-cart", {
          method: "POST",
          body: JSON.stringify({ cart: freshCartFromServer }),
        });
        const data = await res.json();

        if (data?.updated) {
          setCartWarning(siteCopy?.["custom.inventory_update_message"]);
          const finalCart = await fetchCart(activeId);
          setCart(finalCart);
          localStorage.setItem("user-cart", JSON.stringify(finalCart));
        } else {
          setCart(freshCartFromServer);
          localStorage.setItem(
            "user-cart",
            JSON.stringify(freshCartFromServer)
          );
        }

        setStockMap(data.stockMap || {});
      } catch (err) {
        console.error("Cart open validation failed", err);
      }
    }

    validateOnOpen();
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && sheetRef.current) {
      sheetRef.current.style.transform = "";
      currentY.current = 0;
    }
  }, [isOpen]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (window.innerWidth >= 768) return;
    startY.current = e.clientY;
    setDragging(true);
    sheetRef.current?.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !sheetRef.current) return;
    const delta = e.clientY - startY.current;
    if (delta < 0) return;
    currentY.current = delta;
    sheetRef.current.style.transform = `translateY(${delta}px)`;
  };

  const onPointerUp = () => {
    if (!dragging || !sheetRef.current) return;
    setDragging(false);
    if (currentY.current > 120) {
      onClose();
    } else {
      sheetRef.current.style.transform = "translateY(0px)";
    }
    currentY.current = 0;
  };

  const handleRemove = async (
    variantId: string,
    cartLineId: string,
    attributes: any[]
  ) => {
    try {
      await addToCart(variantId, 0, attributes, cartLineId);
    } catch (err) {
      console.error("Remove item failed", err);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-100 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        ref={sheetRef}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ touchAction: "none" }}
        className={`fixed right-0 bottom-0 left-0 z-101 h-[85vh] rounded-t-4xl bg-[#FFFFFF] shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "max-md:translate-y-0" : "max-md:translate-y-full"} md:top-0 md:left-auto md:h-screen md:w-117 md:rounded-none ${isOpen ? "md:translate-x-0" : "md:translate-x-full"}`}
      >
        <div
          onPointerDown={onPointerDown}
          className="flex w-full justify-center py-4 md:hidden"
        >
          <div className="h-1 w-30 rounded-full bg-gray-300" />
        </div>
        <div className="flex h-full flex-col pt-2 md:pt-12 lg:pt-12">
          <div className="flex items-center justify-between px-4">
            <span className="text-[12px]! leading-[120%] font-medium tracking-[8%] text-[#751E00] uppercase md:text-xs md:text-[13px]! lg:text-[13px]!">
              {siteCopy["custom.cart_heading"] || "Cart"}
            </span>
          </div>
          {cartWarning && (
            <div className="mx-6 my-2 flex items-center justify-between rounded-lg border border-[#D06223] bg-[#FFF6EC] px-3 py-2 text-[#751E00]">
              <p className="text-[12px] leading-[130%]">{cartWarning}</p>
              <button
                onClick={() => setCartWarning(null)}
                className="ml-2 shrink-0 cursor-pointer text-[#751E00]"
              >
                <X size={14} />
              </button>
            </div>
          )}

          <div className="no-scrollbar flex-1 overflow-y-auto pb-18 md:pb-10">
            {cartItems.length === 0 && (
              <div className="flex h-[66%] flex-col items-center justify-center px-6 text-center">
                <p className="text-lg">
                  {siteCopy["custom.empty_cart_message"] ||
                    "Your cart is empty"}
                </p>
              </div>
            )}

            {cartItems?.length > 0 && (
              <>
                <div className="flex h-[350px] flex-col gap-3 overflow-y-auto pt-3.5 pr-1 pb-3 pl-4 [scrollbar-gutter:stable] md:pt-4 lg:pt-4">
                  {cartItems.map((item) => {
                    const node = item.node;
                    const variantId = node.merchandise.id;
                    const lineId = node.id;
                    const price = Number(node.merchandise.price.amount);
                    const attributes =
                      node?.attributes?.map(
                        ({ __typename, ...rest }: any) => rest
                      ) || [];

                    const addonAttr = attributes.find(
                      (attr: any) => attr.key === "addon"
                    );
                    const rawLabel = addonAttr?.value;

                    const poojaThaliLabel = rawLabel
                      ?.replace(/\s*\(.*?\)\s*/g, "")
                      .trim();

                    return (
                      <div
                        key={lineId}
                        className="relative flex gap-3 rounded-xl border-[0.5px] border-[#FFC0A9] bg-[#FFF6EC] p-3"
                      >
                        <button
                          onClick={() =>
                            handleRemove(variantId, lineId, attributes)
                          }
                          className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-gray-600"
                        >
                          <X size={20} className="text-[#797979]" />
                        </button>

                        <img
                          src={
                            item?.node?.merchandise?.image?.url ||
                            "/images/fallback-img.jpg"
                          }
                          alt={item?.node?.merchandise?.image?.altText || ""}
                          className="h-32.5! w-32.5 shrink-0 rounded-lg object-contain"
                        />

                        <div className="flex w-full flex-col justify-between gap-2 px-1 py-2">
                          <div className="flex flex-col gap-3 pr-4">
                            <h3 className="text-[16px]! leading-[126%] tracking-[0.04em]">
                              {truncateStringData(
                                item?.node?.merchandise?.product?.title,
                                50
                              )}
                            </h3>
                            {poojaThaliLabel && (
                              <span className="text-[12px] leading-[100%] font-medium tracking-[0.064em]">
                                {poojaThaliLabel}
                              </span>
                            )}
                            <p className="text-sm leading-[118%] font-normal tracking-[4%] text-[#D06223] capitalize">
                              ₹
                              {price % 1 === 0
                                ? price
                                : item?.node?.merchandise?.price?.amount}
                            </p>
                          </div>
                          <div className="max-w-36">
                            <AddToCartButton
                              productId={variantId}
                              lineId={lineId}
                              initialAttributes={attributes}
                              variant="outlineBtn"
                              extraClasses="w-fit h-[31px]"
                              maxQuantity={stockMap?.[variantId]}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subtotal */}
                <div className="px-4 py-3 md:px-6 lg:px-4">
                  <div className="flex items-center justify-between pb-[6.5px]">
                    <span className="text-[16px] leading-[100%] font-medium tracking-[4%] uppercase">
                      {siteCopy["custom.cart_subtotal"] || "Subtotal"}
                    </span>
                    <span className="text-[16px] leading-[100%] font-medium tracking-[4%]">
                      ₹{formatPrice(Number(subtotal))}
                    </span>
                  </div>
                  <p className="pt-[6.5px] text-[12px] leading-[100%] font-medium tracking-[6.4%]">
                    {siteCopy["custom.tax_included_text"] ||
                      "tax included. shipping calculated at checkout."}
                  </p>
                  <button
                    onClick={async () => {
                      if (!cart?.checkoutUrl || !cart?.id) return;

                      try {
                        const cartSnapshot = cart;
                        const stockSnapshot = stockMap;

                        const res = await fetch("/api/validate-cart", {
                          method: "POST",
                          body: JSON.stringify({ cart: cartSnapshot }),
                        });

                        let data: any = { updated: false };

                        try {
                          data = await res.json();
                        } catch (e) {
                          console.error("Invalid JSON response");
                        }

                        if (data?.updated) {
                          const updatedCart = await fetchCart(cartSnapshot.id);

                          if (updatedCart) {
                            setCart(updatedCart);
                          }

                          setStockMap(data.stockMap ?? stockSnapshot ?? {});
                        }

                        const origin = window.location.origin;

                        const checkoutUrl = `${cartSnapshot.checkoutUrl}${
                          cartSnapshot.checkoutUrl.includes("?") ? "&" : "?"
                        }return_url=${origin}/order-success&cancel_url=${origin}/order-failure`;

                        window.location.assign(checkoutUrl);
                      } catch (err) {
                        console.error("Checkout validation failed", err);
                      }
                    }}
                    className="mt-6 w-full cursor-pointer rounded-xl bg-[#AF431D] py-4 text-[16px] leading-[100%] font-medium tracking-[4%] text-white uppercase transition-transform active:scale-95"
                  >
                    {siteCopy["custom.checkout_label"] || "CHECKOUT"}
                  </button>
                </div>
              </>
            )}

            {/* Top Picks */}
            {recommendedProducts.length > 0 && (
              <>
                <div className="flex items-center justify-between px-4 pt-5 pb-4 md:px-6 lg:px-4">
                  <span className="text-xs leading-[1.12] font-medium text-[#751E00] md:text-[13px]">
                    {siteCopy["custom.top_picks_heading"] || "Top Picks"}
                  </span>

                  <div className="flex gap-3.5">
                    <button
                      ref={(node) => setPrevBtn(node)}
                      className="cursor-pointer p-2"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      ref={(node) => setNextBtn(node)}
                      className="cursor-pointer p-2"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                {prevBtn && nextBtn ? (
                  <div>
                    <SwiperWrapper
                      prevEl={prevBtn}
                      nextEl={nextBtn}
                      items={recommendedProducts}
                      renderItem={(item: any, idx) => (
                        <CommonProductCard
                          key={`${item.handle}-${idx}`}
                          card={item}
                          title={item?.collectionHandle}
                          className="h-full! border border-[#D0622354] p-2 pb-3"
                          imageClasses="h-36!"
                          contentClasses="top-picks-cart-text"
                          smallBadges={true}
                          topPickSmallCard={true}
                        />
                      )}
                      slidesPerView={"auto"}
                      slidesOffsetBefore={16}
                      slidesOffsetAfter={16}
                      spaceBetween={12}
                      breakpoints={{
                        425: { spaceBetween: 16 },
                        768: {
                          spaceBetween: 16,
                          slidesOffsetBefore: 16,
                          slidesOffsetAfter: 16,
                        },
                      }}
                      swiperClass="pb-10"
                      swiperSlideClasses="w-[156px]! h-auto!"
                      scrollMode="free"
                    />
                  </div>
                ) : (
                  <div className="h-40" />
                )}
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
