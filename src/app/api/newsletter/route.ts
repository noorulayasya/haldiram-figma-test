import { NextResponse } from "next/server";
import { GET_CUSTOMER_ID_QUERY } from "@/query/query";

const SHOPIFY_API_URL = process.env.NEXT_PUBLIC_SHOPIFY_API_URL!;
const SHOPIFY_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!;
const SHOPIFY_ADMIN_API_URL = process.env.SHOPIFY_ADMIN_API_URL!;
const SHOPIFY_ADMIN_TOKEN = process.env.SHOPIFY_ADMIN_API_TOKEN!;

// GraphQL queries/mutations
const CUSTOMER_CREATE_MUTATION = `
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
        state
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_EMAIL_CONSENT_UPDATE = `
  mutation customerEmailMarketingConsentUpdate($input: CustomerEmailMarketingConsentUpdateInput!) {
    customerEmailMarketingConsentUpdate(input: $input) {
      customer {
        id
        emailMarketingConsent {
          marketingState
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // Check if customer exists
    const customerIdResponse = await fetch(SHOPIFY_ADMIN_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": SHOPIFY_ADMIN_TOKEN,
      },
      body: JSON.stringify({
        query: GET_CUSTOMER_ID_QUERY,
        variables: { query: `email:${email}` },
      }),
    });

    const customerIdData = await customerIdResponse.json();
    let customerId =
      customerIdData?.data?.customers?.edges?.[0]?.node?.id || null;

    // If customer doesn't exist, create one
    if (!customerId) {
      const createResponse = await fetch(SHOPIFY_ADMIN_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": SHOPIFY_ADMIN_TOKEN,
        },
        body: JSON.stringify({
          query: CUSTOMER_CREATE_MUTATION,
          variables: {
            input: { email },
          },
        }),
      });

      const createData = await createResponse.json();
      const errors = createData?.data?.customerCreate?.userErrors || [];

      if (errors.length) {
        return NextResponse.json({ success: false, errors });
      }

      customerId = createData?.data?.customerCreate?.customer?.id;
    }

    // Update email marketing consent
    const consentResponse = await fetch(SHOPIFY_ADMIN_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": SHOPIFY_ADMIN_TOKEN,
      },
      body: JSON.stringify({
        query: CUSTOMER_EMAIL_CONSENT_UPDATE,
        variables: {
          input: {
            customerId,
            emailMarketingConsent: {
              marketingState: "SUBSCRIBED",
              marketingOptInLevel: "SINGLE_OPT_IN",
            },
          },
        },
      }),
    });

    const consentData = await consentResponse.json();
    const consentErrors =
      consentData?.data?.customerEmailMarketingConsentUpdate?.userErrors || [];

    if (consentErrors.length) {
      return NextResponse.json({ success: false, errors: consentErrors });
    }

    return NextResponse.json({
      success: true,
      customerId,
      subscribed: true,
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
