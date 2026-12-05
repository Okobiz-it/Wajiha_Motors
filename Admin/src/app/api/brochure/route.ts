import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { getSignedCloudinaryDownloadUrl } from "@/lib/cloudinary";

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get("url")?.trim() || "";
  if (!rawUrl) {
    return new Response("Missing brochure url", { status: 400 });
  }

  const rawFileName = rawUrl.split("/").pop()?.split("?")[0] || "brochure.pdf";
  const safeFileName = rawFileName.replace(/[^a-zA-Z0-9._-]/g, "_") || "brochure.pdf";

  if (rawUrl.startsWith("/uploads/")) {
    const cleanRel = rawUrl.replace(/^\/+/, "");
    const uploadsRoot = path.resolve(process.cwd(), "public", "uploads");
    const target = path.resolve(process.cwd(), "public", cleanRel);
    if (!target.startsWith(uploadsRoot + path.sep)) {
      return new Response("Forbidden", { status: 403 });
    }
    try {
      const fileBuffer = await fs.readFile(target);
      return new Response(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${safeFileName}"`,
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      return new Response("Brochure not found", { status: 404 });
    }
  }

  const signedUrl = getSignedCloudinaryDownloadUrl(rawUrl);
  if (!signedUrl) {
    return new Response("Invalid or unauthorized brochure URL", { status: 400 });
  }

  const upstream = await fetch(signedUrl, { cache: "no-store" });
  if (!upstream.ok || !upstream.body) {
    return new Response("Unable to load brochure PDF", { status: upstream.status || 502 });
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${safeFileName}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
