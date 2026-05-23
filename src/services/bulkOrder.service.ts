export const submitBulkOrderForm = async (data: any) => {
  const res = await fetch("/api/bulk-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};
