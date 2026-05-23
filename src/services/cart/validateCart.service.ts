import { shopifyAdminFetch } from "../shopifyAdmin";
import { shopifyStorefrontFetch } from "../shopifyStorefront";

/**
 * Get inventory across ALL locations
 */
const GET_VARIANTS_INVENTORY = `
  query getVariants($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        inventoryItem {
          id
          inventoryLevels(first: 10) {
            edges {
              node {
                quantities(names: ["available"]) {
                  name
                  quantity
                }
              }
            }
          }
        }
      }
    }
  }
`;

const CART_LINES_UPDATE = `
mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
  cartLinesUpdate(cartId: $cartId, lines: $lines) {
    cart { id totalQuantity }
    userErrors { message }
  }
}
`;

export async function validateCartService(cart: any) {
  try {
    const lines = cart?.lines?.edges || [];

    if (!lines.length) {
      return { updated: false, stockMap: {} };
    }

    // 1. Collect variant IDs
    const variantIds = lines.map((l: any) => l.node.merchandise.id);

    // 2. Fetch real inventory (Admin API)
    const data = await shopifyAdminFetch(GET_VARIANTS_INVENTORY, {
      ids: variantIds,
    });

    const updates: any[] = [];
    const stockMap: Record<string, number> = {}; //  ADD THIS

    // 3. Compare cart vs stock
    for (const line of lines) {
      const variant = data.nodes.find(
        (v: any) => v?.id === line.node.merchandise.id
      );

      const levels = variant?.inventoryItem?.inventoryLevels?.edges ?? [];

      const stock = levels.reduce((sum: number, edge: any) => {
        const qty =
          edge.node.quantities?.find((q: any) => q.name === "available")
            ?.quantity ?? 0;

        return sum + qty;
      }, 0);

      const variantId = line.node.merchandise.id;
      const cartQty = line.node.quantity;

      // STORE REAL STOCK
      stockMap[variantId] = stock;

      if (cartQty > stock) {
        updates.push({
          id: line.node.id,
          quantity: stock,
        });
      }
    }

    // 4. Update cart if needed
    if (updates.length > 0) {
      await shopifyStorefrontFetch(CART_LINES_UPDATE, {
        cartId: cart.id,
        lines: updates,
      });

      return {
        updated: true,
        updates,
        stockMap, // IMPORTANT
      };
    }

    // EVEN IF NO UPDATE, RETURN STOCK
    return {
      updated: false,
      stockMap,
    };
  } catch (err) {
    console.error("validateCartService error:", err);

    return {
      updated: false,
      stockMap: {},
    };
  }
}
