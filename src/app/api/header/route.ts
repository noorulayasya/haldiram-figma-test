import { getHeaderMenu } from "@/server/shopify/header.repo";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await getHeaderMenu();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: "failed to fetch header menu" },
      { status: 500 }
    );
  }
}
