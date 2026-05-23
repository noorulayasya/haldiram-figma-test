"use client";

import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { cartAtom } from "@/store/cart";
import client from "@/query/client";
import { CREATE_CART } from "@/query/query";

export default function LogoutPage() {
  const setCart = useSetAtom(cartAtom);

  useEffect(() => {
    const logoutSequence = async () => {
      localStorage.removeItem("token");
      localStorage.removeItem("customerToken");
      localStorage.removeItem("customer");
      localStorage.removeItem("user-cart");

      setCart({ id: "", lines: { edges: [] } } as any);

      try {
        const { data } = await client.mutate({
          mutation: CREATE_CART,
        });

        const newGuestCart = data?.cartCreate?.cart;

        if (newGuestCart) {
          localStorage.setItem("user-cart", JSON.stringify(newGuestCart));
          setCart(newGuestCart);
        }
      } catch (error) {
        console.error("Guest cart creation failed during logout", error);
      } finally {
        window.location.replace("/");
      }
    };

    logoutSequence();
  }, [setCart]);

  return (
    <div className="flex h-screen items-center justify-center">
      <h2 className="text-[#AF431D]">Logging out...</h2>
    </div>
  );
}
