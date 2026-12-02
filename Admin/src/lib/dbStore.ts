import { promises as fs } from "fs";
import path from "path";
import type { AdminDatabase } from "@/types/admin";
import { connectMongo, isMongoConfigured } from "./mongodb";
import { StoreModel } from "./models";

const DB_PATH = path.resolve(process.cwd(), "..", "shared-data", "db.json");

const DEFAULT_BODY_TYPES = [
  { id: "bt-1", name: "SUV", active: true },
  { id: "bt-2", name: "Sedan", active: true },
  { id: "bt-3", name: "Hatchback", active: true },
  { id: "bt-4", name: "Truck", active: true },
  { id: "bt-5", name: "Coupe", active: true },
];

function normalizeDb(raw: Partial<AdminDatabase>): AdminDatabase {
  const siteSettings = raw.siteSettings || {
    brandName: "WAJIAH MOTORS",
    tagline: "Dinajpur Trusted Auto Hub",
    hotline: "০১৯৭৪-৭৯৬৭৮১ / ০১৭১৫-৭৯৬৭৮১",
    phone: "01974796781 / 01715796781",
    email: "hossenrafaet@gmail.com, m.rafaeth@yahoo.com",
    address: "সরকারি কলেজ মোড়, টার্মিনাল রোড, মির্জাপুর, দিনাজপুর",
    bkashMerchant: "01974796781",
    nagadMerchant: "01715796781",
    insideDhakaFee: 60,
    outsideDhakaFee: 120,
  };

  return {
    siteSettings,
    heroSlides: raw.heroSlides || [],
    categories: raw.categories || [],
    brands: raw.brands || [],
    bodyTypes: raw.bodyTypes && raw.bodyTypes.length > 0 ? raw.bodyTypes : DEFAULT_BODY_TYPES,
    cars: (raw.cars || []).map((c) => {
      const images = c.images && c.images.length > 0 ? c.images : c.image ? [c.image] : [];
      const thumbnail = c.thumbnail || c.image || images[0] || "";
      return {
        ...c,
        slug: c.slug || c.id,
        usageType: c.usageType || (c.vehicleType === "Truck" ? "Commercial" : "Passenger"),
        featured: Boolean(c.featured),
        images,
        thumbnail,
        specs: c.specs || {},
        richContent: c.richContent || "",
        description: c.description || "",
        drivetrain: c.drivetrain || "FWD",
        exteriorColor: c.exteriorColor || "Pearl White",
        interiorColor: c.interiorColor || "Black",
        vin: c.vin || "N/A",
        warranty: c.warranty || "1 Year Official Warranty",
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
        recommendedInterval: s.recommendedInterval || "Every 6 Months",
        supportedVehicles:
          s.supportedVehicles && s.supportedVehicles.length > 0
            ? s.supportedVehicles
            : ["Sedan", "SUV", "Truck"],
        images,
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
