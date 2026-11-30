import { NextRequest, NextResponse } from "next/server";
import { updateRawStoreDatabase } from "@/lib/storefront";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const customerName = String(body.customerName || "").trim();
    const phone = String(body.phone || "").trim();

    if (!customerName || !phone) {
      return NextResponse.json(
        { error: "Customer name and phone are required" },
        { status: 400 }
      );
    }

    const id =
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim()
        : `INQ-${Math.floor(10000 + Math.random() * 90000)}`;

    const inquiry = {
      id,
      customerName,
      phone,
      email: String(body.email || "").trim(),
      address: body.address ? String(body.address).trim() : undefined,
      carModel: body.carModel ? String(body.carModel).trim() : undefined,
      carRegNo: body.carRegNo ? String(body.carRegNo).trim() : undefined,
      preferredDate: body.preferredDate ? String(body.preferredDate).trim() : undefined,
      preferredTime: body.preferredTime ? String(body.preferredTime).trim() : undefined,
      type: String(body.type || "General Inquiry").trim(),
      subject: String(body.subject || "Customer Inquiry").trim(),
      message: String(body.message || "").trim(),
      status: "NEW",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    await updateRawStoreDatabase((db) => ({
      ...db,
      inquiries: [inquiry, ...(Array.isArray(db.inquiries) ? db.inquiries : [])],
    }));

    return NextResponse.json({ ok: true, id, inquiry });
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}
