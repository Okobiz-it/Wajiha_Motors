import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { compressAndUploadImage, deleteMediaAsset, uploadBrochurePdf } from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const session = await getServerAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general");
    const maxWidth = Number(formData.get("maxWidth") || 1400);

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const uploaded = isPdf
      ? await uploadBrochurePdf(buffer, file.name, folder === "general" ? "brochures" : folder)
      : await compressAndUploadImage(buffer, folder, maxWidth);
    return NextResponse.json(uploaded);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = (await req.json()) as { url?: string; urls?: string[] };
    const targets = [
      ...(body.url ? [body.url] : []),
      ...(Array.isArray(body.urls) ? body.urls : []),
    ];

    await Promise.all(targets.map((target) => deleteMediaAsset(target)));
    return NextResponse.json({ ok: true, deletedCount: targets.length });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
