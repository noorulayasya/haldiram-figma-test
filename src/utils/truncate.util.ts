export const truncateStringData = (text?: string, limit?: number): string => {
  // Fallback for invalid text
  if (typeof text !== "string") return "";

  // If limit is not a valid positive number, return original
  if (typeof limit !== "number" || limit <= 0) return text;

  // If already within limit
  if (text.length <= limit) return text;

  // Ensure we don’t break in the middle of a word (optional)
  const truncated = text.slice(0, limit);

  const lastSpace = truncated.lastIndexOf(" ");
  const safeText = lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated;

  return safeText + "...";
};
