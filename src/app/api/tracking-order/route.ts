import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { trackingNumber } = await req.json();

    if (!trackingNumber) {
      return Response.json(
        { error: "Tracking number is required" },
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
        query: `
            query getOrderByTracking($tracking: String!) {
              orders(first: 10, query: $tracking) {
                edges {
                  node {
                    id
                    name
                    createdAt
                    displayFinancialStatus
                    displayFulfillmentStatus
                    totalPriceSet {
                      shopMoney {
                        amount
                        currencyCode
                      }
                    }
                    fulfillments {
                      trackingInfo {
                        number
                        url
                        company
                      }
                      status
                      createdAt
                    }
                  }
                }
              }
            }
          `,
        variables: {
          tracking: `tracking_number:${trackingNumber}`,
        },
      }),
    });

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
