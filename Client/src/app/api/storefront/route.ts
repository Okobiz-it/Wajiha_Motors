import { NextResponse } from "next/server";
import { getStorefrontData } from "@/lib/storefront";

export async function GET() {
  try {
    const data = await getStorefrontData();
    return NextResponse.json(data);
  } catch (err) {
    console.error("GET /api/storefront error:", err);
    return NextResponse.json({ error: "Failed to load storefront data" }, { status: 500 });
  }
}
