type RegisterPayload = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  errorCode?: string;
  customer?: T;
};

// ─── Common API Fetch ─────────────────────────────
async function apiFetch<T>(url: string, options: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  let data: any;

  try {
    data = await res.json();
  } catch (err) {
    const text = await res.text();
    console.error("Non-JSON response:", text);
    throw new Error("Server error: Invalid JSON response");
  }

  // Only throw when actual failure
  if (!res.ok || data?.success === false) {
    const err: any = new Error(data?.message || "Something went wrong");
    err.errorCode = data?.errorCode ?? null;
    throw err;
  }

  return data;
}

// ─── Register Customer ─────────────────────────────
export async function registerCustomer(data: RegisterPayload) {
  const response = await apiFetch<ApiResponse<any>>("/api/registration", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return response;
}
