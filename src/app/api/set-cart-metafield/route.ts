import { NextResponse } from "next/server";

const ADMIN_API = process.env.SHOPIFY_ADMIN_API_URL!;
const TOKEN = process.env.SHOPIFY_ADMIN_API_TOKEN!;

export async function POST(req: Request) {
  try {
    const { customerId, cartId } = await req.json();

    const query = `
      mutation setActiveCart($ownerId: ID!, $cartId: String!) {
        metafieldsSet(metafields: [
          {
            ownerId: $ownerId
            namespace: "custom"
            key: "active_cart_id"
            type: "single_line_text_field"
            value: $cartId
          }
        ]) {
          metafields {
            id
            value
          }
          userErrors {
            message
          }
        }
      }
    `;

    const res = await fetch(ADMIN_API, {
      method: "POST",
      headers: {
        "X-Shopify-Access-Token": TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          ownerId: customerId,
          cartId,
        },
      }),
    });

    const json = await res.json();

    return NextResponse.json(json);
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
