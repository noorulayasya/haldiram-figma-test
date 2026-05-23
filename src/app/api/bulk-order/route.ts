import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const response = await fetch(process.env.SHOPIFY_ADMIN_API_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": process.env.SHOPIFY_ADMIN_API_TOKEN!,
    },
    body: JSON.stringify({
      query: `
        mutation CreateBulkOrder($metaobject: MetaobjectCreateInput!) {
          metaobjectCreate(metaobject: $metaobject) {
            metaobject {
              id
              type
            }
            userErrors {
              field
              message
            }
          }
        }
        `,
      variables: {
        metaobject: {
          type: "bulk_order",
          fields: [
            { key: "full_name", value: body.full_name },
            { key: "mobile_number", value: body.mobile_number },
            { key: "email_address", value: body.email_address },
            { key: "enquiry_message", value: body.enquiry_message },
          ],
        },
      },
    }),
  });

  const data = await response.json();

  return NextResponse.json(data);
}
