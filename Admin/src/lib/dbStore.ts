import { promises as fs } from "fs";
import path from "path";
import type { AdminDatabase } from "@/types/admin";
import { connectMongo, isMongoConfigured } from "./mongodb";
import { StoreModel } from "./models";

const DB_PATH = path.resolve(process.cwd(), "..", "shared-data", "db.json");

const CP1252_MAP: Record<number, number> = {
  0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85,
  0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a,
  0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92,
  0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c,
  0x017e: 0x9e, 0x0178: 0x9f,
};

function fixMojibakeString(str: string): string {
  if (!str || !/[àâã]/.test(str)) return str;
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code <= 0xff) {
      bytes.push(code);
    } else if (CP1252_MAP[code] !== undefined) {
      bytes.push(CP1252_MAP[code]);
    } else {
      return str;
    }
  }
  try {
    const decoded = Buffer.from(bytes).toString("utf8");
    if (!decoded.includes("\uFFFD") && /[\u0980-\u09FF\u2013\u2014\u2022৳]/.test(decoded)) {
      return decoded;
    }
  } catch {
    // keep original on decode error
  }
  return str;
}

function fixMojibakeDeep<T>(value: T): T {
  if (typeof value === "string") {
    return fixMojibakeString(value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => fixMojibakeDeep(item)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[fixMojibakeString(k)] = fixMojibakeDeep(v);
    }
    return out as T;
  }
  return value;
}

function normalizeDb(rawInput: Partial<AdminDatabase>): AdminDatabase {
  const raw = fixMojibakeDeep(rawInput);
  const siteSettings = {
    brandName: "WAJIAH MOTORS",
    tagline: "Dinajpur Trusted Auto Hub",
    hotline: "০১৯৭৪-৭৯৬৭৮১ / ০১৭১৫-৭৯৬৭৮১",
    phone: "01974796781 / 01715796781",
    email: "hossenrafaet@gmail.com, m.rafaeth@yahoo.com",
    address: "সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর",
    insideDhakaFee: 60,
    outsideDhakaFee: 120,
    ...(raw.siteSettings || {}),
    bkashMerchant: "01715796781",
    nagadMerchant: "01715796781",
  };

  return {
    siteSettings,
    heroSlides: raw.heroSlides || [],
    categories: raw.categories || [],
    brands: raw.brands || [],
    bodyTypes: Array.isArray(raw.bodyTypes) ? raw.bodyTypes : [],
    cars: (raw.cars || []).map((c) => {
      const images = c.images && c.images.length > 0 ? c.images : c.image ? [c.image] : [];
      const thumbnail = c.thumbnail || c.image || images[0] || "";
      return {
        ...c,
        slug: c.slug || c.id,
        usageType: c.usageType || (c.vehicleType === "Truck" ? "Commercial" : "Passenger"),
        featured: Boolean(c.featured),
        images,
        youtubeVideos: Array.isArray(c.youtubeVideos) ? c.youtubeVideos : [],
        galleryOrder: Array.isArray(c.galleryOrder) ? c.galleryOrder : [],
        brochureUrl: c.brochureUrl || "",
        thumbnail,
        specs: c.specs || {},
        richContent: c.richContent || "",
        description: c.description || "",
        drivetrain: c.drivetrain || "",
        seatCount: c.seatCount || "",
        payload: c.payload || "",
        bodyLength: c.bodyLength || "",
        torque: c.torque || "",
        tireSize: c.tireSize || "",
        exteriorColor: c.exteriorColor || "",
        interiorColor: c.interiorColor || "",
        vin: c.vin || "",
        warranty: c.warranty || "",
      };
    }),
    parts: (raw.parts || []).map((p) => {
      const images = p.images && p.images.length > 0 ? p.images : p.image ? [p.image] : [];
      const thumbnail = p.thumbnail || p.image || images[0] || "";
      const mrp = Number(p.mrp || 0);
      const price = Number(p.price ?? mrp);
      const computedPct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
      return {
        ...p,
        slug: p.slug || p.id,
        subtitle: p.subtitle || "",
        discountType: p.discountType || (computedPct > 0 ? "percent" : "none"),
        discountValue: p.discountValue ?? computedPct,
        discountPercent: p.discountPercent ?? computedPct,
        featured: Boolean(p.featured),
        images,
        youtubeVideos: Array.isArray(p.youtubeVideos) ? p.youtubeVideos : [],
        galleryOrder: Array.isArray(p.galleryOrder) ? p.galleryOrder : [],
        thumbnail,
        specs: p.specs || {},
        richContent: p.richContent || "",
      };
    }),
    accessories: (raw.accessories || []).map((a) => {
      const images = a.images && a.images.length > 0 ? a.images : a.image ? [a.image] : [];
      const thumbnail = a.thumbnail || a.image || images[0] || "";
      const mrp = Number(a.mrp || 0);
      const price = Number(a.price ?? mrp);
      const computedPct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
      return {
        ...a,
        slug: a.slug || a.id,
        subtitle: a.subtitle || "",
        discountType: a.discountType || (computedPct > 0 ? "percent" : "none"),
        discountValue: a.discountValue ?? computedPct,
        discountPercent: a.discountPercent ?? computedPct,
        featured: Boolean(a.featured),
        images,
        youtubeVideos: Array.isArray(a.youtubeVideos) ? a.youtubeVideos : [],
        galleryOrder: Array.isArray(a.galleryOrder) ? a.galleryOrder : [],
        thumbnail,
        specs: a.specs || {},
        richContent: a.richContent || "",
      };
    }),
    services: (raw.services || []).map((s) => {
      const images = s.images && s.images.length > 0 ? s.images : s.image ? [s.image] : [];
      const thumbnail = s.thumbnail || s.image || images[0] || "";
      return {
        ...s,
        slug: s.slug || s.id,
        subtitle: s.subtitle || "",
        recommendedInterval: s.recommendedInterval || "",
        supportedVehicles: Array.isArray(s.supportedVehicles) ? s.supportedVehicles : [],
        images,
        youtubeVideos: Array.isArray(s.youtubeVideos) ? s.youtubeVideos : [],
        galleryOrder: Array.isArray(s.galleryOrder) ? s.galleryOrder : [],
        thumbnail,
        specs: s.specs || {},
        richContent: s.richContent || "",
        featured: Boolean(s.featured),
      };
    }),
    testimonials: raw.testimonials || [],
    engineers: raw.engineers || [],
    gallery: (raw.gallery || []).map((g, idx) => ({
      ...g,
      order: g.order ?? idx + 1,
      description: g.description || "",
      active: g.active ?? true,
    })),
    inquiries: raw.inquiries || [],
    orders: (raw.orders || []).map((ord) => {
      const s = String(ord.status || "PENDING");
      const status =
        s === "OK" || s === "DISPATCHED" || s === "DELIVERED"
          ? "OK"
          : s === "DECLINED"
            ? "DECLINED"
            : "PENDING";
      return { ...ord, status };
    }),
  };
}

export async function readDatabase(): Promise<AdminDatabase> {
  if (isMongoConfigured()) {
    await connectMongo();
    const doc = await StoreModel.findOne({ key: "wajiha-motors-main" }).lean();
    if (doc?.data) {
      return normalizeDb(doc.data);
    }
    const emptySeed = normalizeDb({});
    await StoreModel.findOneAndUpdate(
      { key: "wajiha-motors-main" },
      { key: "wajiha-motors-main", data: emptySeed },
      { upsert: true, returnDocument: "after" }
    );
    return emptySeed;
  }

  try {
    const raw = (await fs.readFile(DB_PATH, "utf-8")).replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw) as Partial<AdminDatabase>;
    return normalizeDb(parsed);
  } catch {
    return normalizeDb({});
  }
}

export async function writeDatabase(next: AdminDatabase): Promise<void> {
  const normalized = normalizeDb(next);

  if (isMongoConfigured()) {
    await connectMongo();
    await StoreModel.findOneAndUpdate(
      { key: "wajiha-motors-main" },
      { key: "wajiha-motors-main", data: normalized },
      { upsert: true, returnDocument: "after" }
    );
    return;
  }

  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(normalized, null, 2), "utf-8");
}
