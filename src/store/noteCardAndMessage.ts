import { atom } from "jotai";
import { DropdownOption } from "@/types/types";

export const selectedCardAtom = atom<DropdownOption | null>(null);
export const messageAtom = atom<string>("");
