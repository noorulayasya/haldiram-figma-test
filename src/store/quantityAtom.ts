// atoms/quantityAtom.ts
import { atom } from "jotai";

export interface QuantityOption {
  label: string;
  value: number;
  available: boolean;
  price?: {
    amount: number;
    currencyCode: string;
  };
  compareAtPrice?: {
    amount: number;
    currencyCode: string;
  };
  quantityAvailable: number;
  variantId: string;
}

export const selectedQuantityAtom = atom<QuantityOption | null>(null);
