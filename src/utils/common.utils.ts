import { SiteDictionary } from "@/types/types";

// extract "5%" -> 0.05
export const extractPercentage = (str: string = ""): number | null => {
  const match = str.match(/\d*\.?\d+/);
  return match ? Number(match[0]) / 100 : null;
};

// reusable GST applier
export const applyGST = (
  amount: string | number | undefined,
  gstRate?: number | null
): string => {
  const price = Number(amount ?? 0);

  if (gstRate === null || gstRate === undefined) {
    return Math.round(price).toString();
  }

  const updated = price + price * gstRate;
  return Math.round(updated).toString();
};

export const getCopy = (
  dictionary: SiteDictionary | null | undefined,
  key: string,
  defaultText: string = ""
): string => {
  if (!dictionary) return defaultText;

  const value = dictionary[key];

  return value && value.trim() !== "" ? value : defaultText;
};

export const toSlug = (label: string) =>
  label.toLowerCase().trim().replace(/\s+/g, "-");
