import { atom } from "jotai";
import { FilterState, SortValue } from "@/types/types";

export const filterAtom = atom<FilterState>({
  price: [0, 0],
  items: [0, 0],
  occasions: [],
  speciality: [],
});

export const sortAtom = atom<SortValue>("");

export const productsAtom = atom<any[]>([]);

export const originalPriceRangeAtom = atom<[number, number]>([0, 0]);

export const isFilterActiveAtom = atom<boolean>(false);
