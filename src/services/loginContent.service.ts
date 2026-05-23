import client from "@/query/client";
import { LOGIN_CONTENT } from "@/query/query";

export const loginContent = async () => {
  try {
    const res = await client.query<any>({
      query: LOGIN_CONTENT,
      fetchPolicy: "no-cache",
    });
    return res.data;
  } catch (error) {
    console.error("ERROR IN GETTING LOGIN CONTENT ::", error);
    return null;
  }
};
