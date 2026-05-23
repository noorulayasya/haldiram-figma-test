import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";
import type { Cart } from "@/types/types";

// Create a safe storage handler for TypeScript and Next.js SSR
const storage = createJSONStorage<Cart | null>(() => {
  if (typeof window !== "undefined") {
    return window.localStorage;
  }
  // Fallback for SSR to prevent "undefined" type errors
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  } as unknown as Storage;
});

export const cartAtom = atomWithStorage<Cart | null>(
  "user-cart",
  null,
  storage
);
export const isCartLoadingAtom = atom(false);
