import { validateCartService } from "@/services/cart/validateCart.service";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body?.cart) {
      return Response.json({ updated: false });
    }

    const result = await validateCartService(body.cart);

    return Response.json(result);
  } catch (err: any) {
    console.error("VALIDATE CART ERROR:", err);

    return Response.json(
      {
        updated: false,
        error: err?.message || "Internal Error",
      },
      { status: 200 } // IMPORTANT: never send 500 to frontend
    );
  }
}
