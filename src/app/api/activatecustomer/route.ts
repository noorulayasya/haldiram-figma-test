import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerId, token, password } = body;

    // Validation
    if (!customerId || !token || !password) {
      return NextResponse.json({
        success: false,
        error: "Missing required fields",
      });
    }

    //Shopify API Call
    const response = await fetch(process.env.NEXT_PUBLIC_SHOPIFY_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token":
          process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!,
      },
      body: JSON.stringify({
        query: `
            mutation customerActivate($id: ID!, $input: CustomerActivateInput!) {
              customerActivate(id: $id, input: $input) {
                customer {
                  id
                  email
                }
                customerAccessToken {
                  accessToken
                  expiresAt
                }
                customerUserErrors {
                  field
                  message
                }
              }
            }
          `,
        variables: {
          id: `gid://shopify/Customer/${customerId}`,
          input: {
            activationToken: token,
            password,
          },
        },
      }),
    });

    // Handle HTTP error
    if (!response.ok) {
      const text = await response.text();
      console.error("Shopify HTTP Error:", text);

      return NextResponse.json({
        success: false,
        error: "Shopify request failed",
      });
    }

    const data = await response.json();

    // Handle GraphQL errors (VERY IMPORTANT)
    if (data.errors) {
      console.error("GraphQL Errors:", data.errors);

      return NextResponse.json({
        success: false,
        error: data.errors[0]?.message || "GraphQL error",
      });
    }

    const result = data?.data?.customerActivate;

    // Success
    if (result?.customer && result?.customerAccessToken) {
      return NextResponse.json({
        success: true,
        accessToken: result.customerAccessToken.accessToken,
        expiresAt: result.customerAccessToken.expiresAt,
        customer: result.customer,
      });
    }

    // Shopify user errors
    return NextResponse.json({
      success: false,
      error: result?.customerUserErrors?.[0]?.message || "Activation failed",
    });
  } catch (error: any) {
    console.error("Server Error:", error);

    return NextResponse.json({
      success: false,
      error: "Internal server error",
    });
  }
}
