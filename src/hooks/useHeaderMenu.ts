"use client";

import { fetchHeaderMenu } from "@/services/header.service";
import { useEffect, useState } from "react";

export const useHeaderMenu = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMenu = async () => {
    try {
      setLoading(true);
      const res = await fetchHeaderMenu();
      setData(res);
    } catch (err) {
      setError("Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return { data, loading, error };
};
