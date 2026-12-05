import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { NextRequest } from "next/server";

function getCloudinaryCreds() {
  if (
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ) {
    return {
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    };
  }
  const rawUrl = process.env.CLOUDINARY_URL?.trim();
  if (rawUrl && rawUrl.startsWith("cloudinary://")) {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.hostname && parsed.username && parsed.password) {
        return {
          cloud_name: decodeURIComponent(parsed.hostname),
          api_key: decodeURIComponent(parsed.username),
          api_secret: decodeURIComponent(parsed.password),
        };
      }
    } catch {
      return null;
    }
  }
  return null;
}

function buildSignedCloudinaryDownloadUrl(assetUrl: string): string | null {
  const creds = getCloudinaryCreds();
  if (!creds) return null;

  try {
    const parsed = new URL(assetUrl);
    if (parsed.hostname !== "res.cloudinary.com") return null;
    if (!parsed.pathname.startsWith(`/${creds.cloud_name}/`)) return null;

    const isRaw = parsed.pathname.includes("/raw/upload/");
    const resourceType = isRaw ? "raw" : "image";
    const match = isRaw
      ? parsed.pathname.match(/\/raw\/upload\/(?:v\d+\/)?(.+)$/)
      : parsed.pathname.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-zA-Z0-9]+)?$/);

    const publicId = match ? decodeURIComponent(match[1]) : null;
    if (!publicId) return null;

    const timestamp = Math.floor(Date.now() / 1000);
    const toSign = `attachment=false&public_id=${publicId}&timestamp=${timestamp}&type=upload${creds.api_secret}`;
    const signature = crypto.createHash("sha1").update(toSign).digest("hex");

    const params = new URLSearchParams({
      timestamp: String(timestamp),
      public_id: publicId,
      type: "upload",
      attachment: "false",
      signature,
      api_key: creds.api_key,
    });

    return `https://api.cloudinary.com/v1_1/${creds.cloud_name}/${resourceType}/download?${params.toString()}`;
  } catch {
    return null;
  }
}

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

  const signedUrl = buildSignedCloudinaryDownloadUrl(rawUrl);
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
