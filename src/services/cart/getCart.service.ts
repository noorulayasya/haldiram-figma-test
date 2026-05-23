import { shopifyStorefrontFetch } from "../shopifyStorefront";
import { mapCartLinesWithGST } from "@/utils/convertPriceInCartAPIs";
import { Cart } from "@/types/types";

const GET_CART = `
query getCart($cartId: ID!) {
  cart(id: $cartId) {
    id
    totalQuantity
    checkoutUrl
    cost {
      totalAmount { amount currencyCode }
      subtotalAmount { amount currencyCode }
      totalTaxAmount { amount currencyCode }
    }
    lines(first: 20) {
      edges {
        node {
          id
          quantity
          attributes {
            key
            value
          }
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              availableForSale
              quantityAvailable
              price {
                amount
                currencyCode
              }
              image {
                url
                altText
              }
              product {
                id
                title
                gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
                  value
                }
              }
            }
          }
        }
      }
    }
  }
}
`;

export async function fetchCart(cartId: string): Promise<Cart> {
  const data = await shopifyStorefrontFetch(GET_CART, { cartId });

  if (!data?.cart) {
    throw new Error("Cart not found or invalid cartId");
  }

  const mapped = mapCartLinesWithGST(data.cart.lines, data.cart.cost);

  return {
    ...data.cart,
    lines: mapped.lines,
    cost: mapped.cost,
  };
}
