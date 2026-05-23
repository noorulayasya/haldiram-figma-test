const ADMIN_API = process.env.SHOPIFY_ADMIN_API_URL!;
const TOKEN = process.env.SHOPIFY_ADMIN_API_TOKEN!;

export async function shopifyAdminFetch(query: string, variables: any = {}) {
  const res = await fetch(ADMIN_API, {
    method: "POST",
    headers: {
      "X-Shopify-Access-Token": TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();

  if (json.errors) {
    console.error("FULL ADMIN ERROR:", JSON.stringify(json, null, 2));
    throw new Error(JSON.stringify(json.errors));
  }

  return json.data;
}

export const SET_ACTIVE_CART_METAFIELD = `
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
