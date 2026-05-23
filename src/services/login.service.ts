import client from "@/query/client";
import { CUSTOMER_LOGIN, GET_CUSTOMER } from "@/query/query";

export const getCustomerState = async (email: string): Promise<string> => {
  try {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const json = await res.json();

    const node = json?.data?.customers?.edges?.[0]?.node;
    if (!node) throw new Error("Customer not found");

    return node.state;
  } catch (error) {
    console.error("GET CUSTOMER STATE ERROR:", error);
    throw error;
  }
};

export const loginCustomer = async (email: string, password: string) => {
  try {
    const loginResponse = await client.mutate({
      mutation: CUSTOMER_LOGIN,
      variables: { email, password },
      fetchPolicy: "no-cache",
      context: { fetchOptions: { cache: "no-store" } },
    });



    const loginData = loginResponse.data?.customerAccessTokenCreate;

    if (!loginData) throw new Error("Login failed");
    if (loginData.customerUserErrors?.length) {
      throw new Error(loginData.customerUserErrors[0].message);
    }
    const token = loginData.customerAccessToken?.accessToken;
    console.log(token)
    if (!token) throw new Error("Access token not returned");

    const customerResponse = await client.query({
      query: GET_CUSTOMER,
      variables: { token },
      fetchPolicy: "no-cache",
    });

    return { token, customer: customerResponse.data?.customer };
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    throw error;
  }
};
