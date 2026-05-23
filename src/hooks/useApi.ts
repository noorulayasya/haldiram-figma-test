"use client";

import { useEffect, useState } from "react";

/**
 * Options accepted by useApi hook
 *
 * @template TArgs - Tuple type of arguments passed to the API function
 */
type UseApiOptions<TArgs extends any[]> = {
  /**
   * If true, API will be called automatically on component mount
   * Default: true
   */
  immediate?: boolean;

  /**
   * Initial value of data state
   * Useful to avoid undefined checks in UI
   */
  initialData?: any;

  /**
   * Parameters to be passed to the API function
   * Only used when immediate = true
   */
  params?: TArgs;
};

/**
 * Generic API hook to handle data fetching, loading and error state
 *
 * @template TData - API response type
 * @template TArgs - API function arguments type (tuple)
 *
 * @param apiFn - Async function that performs the API call
 * @param options - Hook configuration options
 *
 * @example
 * const { data, loading, error, execute } = useApi(fetchProducts, {
 *   immediate: true,
 *   params: ["diwali"]
 * });
 */
export const useApi = <TData, TArgs extends any[] = []>(
  apiFn: (...args: TArgs) => Promise<TData>,
  options: UseApiOptions<TArgs> = {}
) => {
  const {
    immediate = true,
    initialData = null,
    params = [] as unknown as TArgs,
  } = options;

  // Stores API response
  const [data, setData] = useState<TData | null>(initialData);

  // Indicates whether API call is in progress
  const [loading, setLoading] = useState<boolean>(immediate);

  // Stores API error (if any)
  const [error, setError] = useState<unknown>(null);

  /**
   * Executes the API function manually.
   * Can be called from event handlers (onClick, onChange, etc.)
   */
  const execute = async (...args: TArgs): Promise<TData> => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiFn(...args);
      setData(response);

      return response;
    } catch (err) {
      console.error("API Error:", err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Auto-execute API on component mount
   * Only runs when `immediate` is true
   */
  useEffect(() => {
    if (immediate) {
      execute(...params);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    data,
    loading,
    error,
    execute, // Manual trigger for API call
  };
};
