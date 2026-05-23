const STOREFRONT_API = process.env.NEXT_PUBLIC_SHOPIFY_API_URL!;
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!;

export async function shopifyStorefrontFetch(
  query: string,
  variables: any = {}
) {
  const res = await fetch(STOREFRONT_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();

  if (json.errors) {
    console.error("Storefront API Error:", json.errors);
    throw new Error("Storefront API failed");
  }

  return json.data;
}
