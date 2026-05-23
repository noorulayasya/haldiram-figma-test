export const submitCustomerFeedbackForm = async (data: any) => {
  const res = await fetch("/api/customer-feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};
