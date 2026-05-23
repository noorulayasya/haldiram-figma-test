// utils/csvPincodeLoader.ts

export const loadPincodeSetFromCSV = async (
  fileUrl: string
): Promise<Set<string>> => {
  try {
    const res = await fetch(fileUrl);
    const text = await res.text();

    const rows = text.trim().split("\n");
    if (!rows.length) return new Set();

    const header = rows[0].split(",");
    const dataRows = rows.slice(1);

    const pincodeIndex = header.findIndex(
      (h) => h.trim().toLowerCase() === "pincode"
    );

    if (pincodeIndex === -1) {
      console.error("Pincode column not found in CSV");
      return new Set();
    }

    const set = new Set<string>();

    dataRows.forEach((row) => {
      const columns = row.split(",");
      const pincode = columns[pincodeIndex]?.trim();
      if (pincode) {
        set.add(pincode);
      }
    });

    return set;
  } catch (error) {
    console.error("CSV Load Error:", error);
    return new Set();
  }
};
