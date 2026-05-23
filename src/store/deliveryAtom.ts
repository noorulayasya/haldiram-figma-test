import { atom } from "jotai";

export type DeliveryStatus = "available" | "not_available" | "invalid" | null;

export const statusAtom = atom<DeliveryStatus>(null);
