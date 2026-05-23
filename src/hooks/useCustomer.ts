"use client";

import { useEffect, useState } from "react";

export default function useCustomer() {
  const [customer, setCustomer] = useState<any>(null);

  useEffect(() => {
    const storedCustomer = localStorage.getItem("customer");

    if (storedCustomer) {
      setCustomer(JSON.parse(storedCustomer));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("customer");
    localStorage.removeItem("token");
    setCustomer(null);
  };

  return {
    customer,
    isLoggedIn: !!customer,
    logout,
  };
}
