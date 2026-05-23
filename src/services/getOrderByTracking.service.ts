//@ts-nocheck

export const getOrderByTracking = async (trackingNumber: string) => {
  try {
    const res = await fetch("/api/tracking-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ trackingNumber }),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch order");
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Error fetching order:", error);
    return null;
  }
};
