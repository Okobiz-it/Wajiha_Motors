import { NextRequest, NextResponse } from "next/server";
import { updateRawStoreDatabase } from "@/lib/storefront";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const customerName = String(body.customerName || "").trim();
    const phone = String(body.phone || "").trim();
    const trxId = String(body.trxId || "").trim().toUpperCase();

    if (!customerName || !phone || !trxId) {
      return NextResponse.json(
        { error: "Customer name, phone, and transaction ID are required" },
        { status: 400 }
      );
    }

    const id =
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim()
        : `WM-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = {
      id,
      customerName,
      phone,
      zone: body.zone === "Outside Dhaka" ? "Outside Dhaka" : "Inside Dhaka",
      division: body.division ? String(body.division).trim() : undefined,
      area: String(body.area || "").trim(),
      address: body.address ? String(body.address).trim() : undefined,
      paymentMethod: body.paymentMethod === "Nagad" ? "Nagad" : "bKash",
      walletNumber: body.walletNumber ? String(body.walletNumber).trim() : undefined,
      trxId,
      itemsSummary: String(body.itemsSummary || "").trim(),
      items: Array.isArray(body.items) ? body.items : undefined,
      subtotal: typeof body.subtotal === "number" ? body.subtotal : undefined,
      discountAmount: typeof body.discountAmount === "number" ? body.discountAmount : undefined,
      deliveryFee: typeof body.deliveryFee === "number" ? body.deliveryFee : undefined,
      total: Number(body.total || 0),
      status: "PENDING",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    await updateRawStoreDatabase((db) => ({
      ...db,
      orders: [order, ...(Array.isArray(db.orders) ? db.orders : [])],
    }));

    return NextResponse.json({ ok: true, id, order });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Failed to save order" }, { status: 500 });
  }
}
