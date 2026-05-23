import { NextRequest, NextResponse } from "next/server";
import { GET_CUSTOMER_ID_QUERY } from "@/query/query";

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    // Server-side validation — never trust client-only checks
    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const response = await fetch(process.env.SHOPIFY_ADMIN_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": process.env.SHOPIFY_ADMIN_API_TOKEN!,
      },
      body: JSON.stringify({
        query: GET_CUSTOMER_ID_QUERY,
        variables: { query: `email:${email}` },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("CUSTOMER STATE API ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch customer state" },
      { status: 500 }
    );
  }
}
