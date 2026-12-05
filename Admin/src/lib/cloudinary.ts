import { v2 as cloudinary } from "cloudinary";
import { promises as fs } from "fs";
import path from "path";
import sharp from "sharp";

function getCloudinaryCredentials() {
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

function isCloudinaryConfigured(): boolean {
  return Boolean(getCloudinaryCredentials());
}

function configureCloudinary() {
  const creds = getCloudinaryCredentials();
  if (!creds) return;
  cloudinary.config({
    ...creds,
    secure: true,
  });
}

/**
 * Extracts Cloudinary public_id from a res.cloudinary.com URL.
 */
export function extractCloudinaryPublicId(url: string): string | null {
  try {
    if (!url.includes("res.cloudinary.com")) return null;
    if (url.includes("/raw/upload/")) {
      const rawMatch = url.match(/\/raw\/upload\/(?:v\d+\/)?(.+)$/);
      return rawMatch ? rawMatch[1] : null;
    }
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-zA-Z0-9]+)?$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export interface UploadedAsset {
  url: string;
  publicId: string;
  storage: "cloudinary" | "local";
}

/**
 * Compresses an image buffer using Sharp (WebP, metadata stripped, resized)
 * and uploads to Cloudinary (or local Client+Admin public/uploads when unconfigured).
 */
export async function compressAndUploadImage(
  inputBuffer: Buffer,
  folder = "general",
  maxWidth = 1400
): Promise<UploadedAsset> {
  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "");
  const compressed = await sharp(inputBuffer)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const publicIdPrefix = `wm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const result = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `wajiha-motors/${safeFolder}`,
          public_id: publicIdPrefix,
          resource_type: "image",
          format: "webp",
        },
        (error, res) => {
          if (error || !res) {
            reject(error || new Error("Cloudinary upload failed"));
          } else {
            resolve({ secure_url: res.secure_url, public_id: res.public_id });
          }
        }
      );
      stream.end(compressed);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      storage: "cloudinary",
    };
  }

  // Local fallback so uploads work identically before Cloudinary credentials are added
  const fileName = `wm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
  const relPath = `/uploads/${safeFolder}/${fileName}`;
  const adminTarget = path.resolve(process.cwd(), "public", "uploads", safeFolder, fileName);
  const clientTarget = path.resolve(process.cwd(), "..", "Client", "public", "uploads", safeFolder, fileName);

  await fs.mkdir(path.dirname(adminTarget), { recursive: true });
  await fs.mkdir(path.dirname(clientTarget), { recursive: true });
  await fs.writeFile(adminTarget, compressed);
  await fs.writeFile(clientTarget, compressed);

  return {
    url: relPath,
    publicId: relPath,
    storage: "local",
  };
}

/**
 * Uploads a PDF brochure buffer as a Cloudinary `raw` asset (or local Client+Admin public/uploads fallback).
 */
export async function uploadBrochurePdf(
  inputBuffer: Buffer,
  originalName = "brochure.pdf",
  folder = "brochures"
): Promise<UploadedAsset> {
  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "") || "brochures";
  const baseName = originalName
    .replace(/\.pdf$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "brochure";
  const fileName = `${baseName}-${Date.now()}.pdf`;

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const result = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `wajiha-motors/${safeFolder}`,
          public_id: fileName,
          resource_type: "raw",
        },
        (error, res) => {
          if (error || !res) {
            reject(error || new Error("Cloudinary PDF upload failed"));
          } else {
            resolve({ secure_url: res.secure_url, public_id: res.public_id });
          }
        }
      );
      stream.end(inputBuffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      storage: "cloudinary",
    };
  }

  const relPath = `/uploads/${safeFolder}/${fileName}`;
  const adminTarget = path.resolve(process.cwd(), "public", "uploads", safeFolder, fileName);
  const clientTarget = path.resolve(process.cwd(), "..", "Client", "public", "uploads", safeFolder, fileName);

  await fs.mkdir(path.dirname(adminTarget), { recursive: true });
  await fs.mkdir(path.dirname(clientTarget), { recursive: true });
  await fs.writeFile(adminTarget, inputBuffer);
  await fs.writeFile(clientTarget, inputBuffer);

  return {
    url: relPath,
    publicId: relPath,
    storage: "local",
  };
}

/**
 * Generates an authenticated Cloudinary download URL so PDFs open cleanly
 * even when direct unsigned PDF CDN delivery is restricted on the account.
 */
export function getSignedCloudinaryDownloadUrl(assetUrl: string): string | null {
  if (!assetUrl.includes("res.cloudinary.com") || !isCloudinaryConfigured()) {
    return null;
  }
  const creds = getCloudinaryCredentials();
  if (!creds) return null;
  if (!assetUrl.includes(`/${creds.cloud_name}/`)) return null;

  const publicId = extractCloudinaryPublicId(assetUrl);
  if (!publicId) return null;

  configureCloudinary();
  const resourceType = assetUrl.includes("/raw/upload/") ? "raw" : "image";
  return cloudinary.utils.private_download_url(publicId, "", {
    resource_type: resourceType,
    type: "upload",
    attachment: false,
  });
}

/**
 * Deletes an uploaded image or raw PDF from Cloudinary (when configured) and/or local storage.
 */
export async function deleteMediaAsset(urlOrPublicId: string): Promise<void> {
  if (!urlOrPublicId) return;

  if (urlOrPublicId.includes("res.cloudinary.com") && isCloudinaryConfigured()) {
    configureCloudinary();
    const publicId = extractCloudinaryPublicId(urlOrPublicId);
    if (publicId) {
      const resourceType = urlOrPublicId.includes("/raw/upload/") ? "raw" : "image";
      await cloudinary.uploader.destroy(publicId, { resource_type: resourceType }).catch(() => undefined);
    }
    return;
  }

  if (urlOrPublicId.startsWith("/uploads/")) {
    const cleanRel = urlOrPublicId.replace(/^\/+/, "");
    const adminTarget = path.resolve(process.cwd(), "public", cleanRel);
    const clientTarget = path.resolve(process.cwd(), "..", "Client", "public", cleanRel);
    await fs.unlink(adminTarget).catch(() => undefined);
    await fs.unlink(clientTarget).catch(() => undefined);
  }
}
