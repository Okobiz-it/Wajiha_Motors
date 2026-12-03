import { cacheLife } from "next/cache";
import { promises as fs } from "fs";
import path from "path";
import type {
  AutoService,
  Car,
  CarInspectionItem,
  CarPart,
  GalleryItem,
  PartReview,
  ServiceAddon,
  ServiceReview,
  StoreBodyType,
  StoreBrand,
  StoreCategory,
  StoreEngineer,
  StoreHeroSlide,
  Testimonial,
} from "@/data/types";
import { connectMongo, isMongoConfigured, StoreModel } from "./mongodb";

const DB_PATH = path.resolve(process.cwd(), "..", "shared-data", "db.json");

export interface RawStoreDatabase {
  siteSettings?: Record<string, unknown>;
  heroSlides?: StoreHeroSlide[];
  categories?: StoreCategory[];
  brands?: StoreBrand[];
  bodyTypes?: StoreBodyType[];
  cars?: Array<Record<string, unknown>>;
  parts?: Array<Record<string, unknown>>;
  accessories?: Array<Record<string, unknown>>;
  services?: Array<Record<string, unknown>>;
  testimonials?: Testimonial[];
  engineers?: StoreEngineer[];
  gallery?: GalleryItem[];
  inquiries?: Array<Record<string, unknown>>;
  orders?: Array<Record<string, unknown>>;
}

export interface StorefrontData {
  heroSlides: StoreHeroSlide[];
  categories: StoreCategory[];
  brands: StoreBrand[];
  bodyTypes: StoreBodyType[];
  cars: Car[];
  parts: CarPart[];
  accessories: CarPart[];
  services: AutoService[];
  testimonials: Testimonial[];
  engineers: StoreEngineer[];
  gallery: GalleryItem[];
}

export async function readRawStoreDatabase(): Promise<RawStoreDatabase> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const doc = await StoreModel.findOne({ key: "wajiha-motors-main" }).lean();
      if (doc?.data) {
        return fixMojibakeDeep(doc.data as RawStoreDatabase);
      }
      return {};
    } catch (err) {
      console.error("MongoDB read error (Client):", err);
      return {};
    }
  }

  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return fixMojibakeDeep(JSON.parse(raw) as RawStoreDatabase);
  } catch {
    return {};
  }
}

export async function updateRawStoreDatabase(
  mutator: (db: RawStoreDatabase) => RawStoreDatabase
): Promise<RawStoreDatabase> {
  const current = await readRawStoreDatabase();
  const next = mutator(current);

  if (isMongoConfigured()) {
    await connectMongo();
    await StoreModel.findOneAndUpdate(
      { key: "wajiha-motors-main" },
      { key: "wajiha-motors-main", data: next },
      { upsert: true, returnDocument: "after" }
    );
    return next;
  }

  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(next, null, 2), "utf-8");
  return next;
}

const CP1252_MAP: Record<number, number> = {
  0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85,
  0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a,
  0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92,
  0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c,
  0x017e: 0x9e, 0x0178: 0x9f,
};

function fixMojibake(str: string): string {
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
    // ignore
  }
  return str;
}

function fixMojibakeDeep<T>(value: T): T {
  if (typeof value === "string") {
    return fixMojibake(value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => fixMojibakeDeep(item)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[fixMojibake(k)] = fixMojibakeDeep(v);
    }
    return out as T;
  }
  return value;
}

function fixSpecsRecord(raw: unknown): Record<string, string> | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "string") {
      out[fixMojibake(k)] = fixMojibake(v);
    }
  }
  return out;
}

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" ? fixMojibake(v) : fallback;
}

function asNumber(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function asStringArray(v: unknown, fallback: string[] = []): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.length > 0) : fallback;
}

function orderWithThumbnail(images: string[], thumbnail?: string): string[] {
  if (!thumbnail) return images;
  if (images.includes(thumbnail)) {
    return [thumbnail, ...images.filter((img) => img !== thumbnail)];
  }
  return [thumbnail, ...images];
}

function mapAdminCar(raw: Record<string, unknown>): Car {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages = rawImages.length > 0 ? rawImages : singleImage ? [singleImage] : [];
  const thumbnail = asString(raw.thumbnail) || baseImages[0] || "";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  const vehicleType = asString(raw.vehicleType, "SUV");
  const usageType =
    raw.usageType === "Commercial" || raw.usageType === "Passenger"
      ? raw.usageType
      : vehicleType === "Truck"
        ? "Commercial"
        : "Passenger";

  return {
    id: asString(raw.id, `car-${Date.now()}`),
    slug: asString(raw.slug, asString(raw.id)),
    name: asString(raw.name, "Vehicle"),
    year: asNumber(raw.year, 2025),
    make: asString(raw.make, "Toyota"),
    model: asString(raw.model, ""),
    condition: raw.condition === "Refurbished" ? "Refurbished" : "New",
    vehicleType,
    usageType,
    price: asNumber(raw.price, 0),
    originalPrice: typeof raw.originalPrice === "number" ? raw.originalPrice : undefined,
    mileage: asNumber(raw.mileage, 0),
    transmission: raw.transmission === "Manual" ? "Manual" : "Automatic",
    fuelType: asString(raw.fuelType, "Hybrid"),
    engine: asString(raw.engine, "2.0L Turbo"),
    drivetrain: asString(raw.drivetrain, "FWD"),
    horsepower: asString(raw.horsepower, "180 HP"),
    exteriorColor: asString(raw.exteriorColor, "Pearl White"),
    interiorColor: asString(raw.interiorColor, "Black"),
    vin: asString(raw.vin, "N/A"),
    warranty: asString(raw.warranty, "1 Year Official Warranty"),
    featured: Boolean(raw.featured),
    thumbnail,
    images: orderedImages,
    highlights: asStringArray(raw.highlights),
    specs: raw.specs && typeof raw.specs === "object" ? (raw.specs as Record<string, string>) : {},
    inspectionReport: Array.isArray(raw.inspectionReport)
      ? (raw.inspectionReport as CarInspectionItem[])
      : [],
    description: asString(raw.description, ""),
    richContent: asString(raw.richContent, ""),
  };
}

function mapAdminPart(raw: Record<string, unknown>): CarPart {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages = rawImages.length > 0 ? rawImages : singleImage ? [singleImage] : [];
  const thumbnail = asString(raw.thumbnail) || baseImages[0] || "";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  const mrp = asNumber(raw.mrp, 0);
  const price = asNumber(raw.price, mrp);
  const discountPercent =
    typeof raw.discountPercent === "number"
      ? raw.discountPercent
      : mrp > price
        ? Math.round(((mrp - price) / mrp) * 100)
        : 0;

  return {
    id: asString(raw.id, `part-${Date.now()}`),
    slug: asString(raw.slug, asString(raw.id)),
    name: asString(raw.name, "Auto Part"),
    subtitle: asString(raw.subtitle, asString(raw.shortDescription, "")),
    sku: asString(raw.sku, "WM-SKU"),
    brand: asString(raw.brand, "OEM"),
    category: asString(raw.category, "Brakes & Rotors"),
    price,
    mrp,
    discountType:
      raw.discountType === "percent" || raw.discountType === "fixed" || raw.discountType === "none"
        ? raw.discountType
        : discountPercent > 0
          ? "percent"
          : "none",
    discountValue: typeof raw.discountValue === "number" ? raw.discountValue : discountPercent,
    discountPercent,
    rating: asNumber(raw.rating, 4.8),
    reviewCount: asNumber(raw.reviewCount, 12),
    inStock: typeof raw.inStock === "boolean" ? raw.inStock : true,
    stockCount: asNumber(raw.stockCount, 10),
    trending:
      typeof raw.featured === "boolean"
        ? raw.featured
        : typeof raw.trending === "boolean"
          ? raw.trending
          : false,
    thumbnail,
    images: orderedImages,
    shortDescription: asString(raw.subtitle, asString(raw.shortDescription, "")),
    compatibleMakes: asStringArray(raw.compatibleMakes, ["Toyota", "Honda"]),
    compatibleModels: asStringArray(raw.compatibleModels, ["Universal Fit"]),
    compatibleEngines: asStringArray(raw.compatibleEngines, ["Standard"]),
    specs: raw.specs && typeof raw.specs === "object" ? (raw.specs as Record<string, string>) : {},
    richContent: asString(raw.richContent, ""),
    reviews: Array.isArray(raw.reviews) ? (raw.reviews as PartReview[]) : [],
  };
}

function mapAdminService(raw: Record<string, unknown>): AutoService {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages = rawImages.length > 0 ? rawImages : singleImage ? [singleImage] : [];
  const thumbnail = asString(raw.thumbnail) || baseImages[0] || "";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  return {
    id: asString(raw.id, `srv-${Date.now()}`),
    slug: asString(raw.slug, asString(raw.id)),
    name: asString(raw.name, "Auto Service"),
    subtitle: asString(raw.subtitle, asString(raw.shortDescription, "")),
    category: asString(raw.category, "Car Wash"),
    badge: asString(raw.badge, "Certified Care"),
    savingsLabel: typeof raw.savingsLabel === "string" ? raw.savingsLabel : undefined,
    highlighted: Boolean(raw.featured),
    featured: Boolean(raw.featured),
    duration: asString(raw.duration, "45 Mins"),
    warranty: asString(raw.warranty, "Service Warranty"),
    recommendedInterval: asString(raw.recommendedInterval, "Every 5,000 KM"),
    supportedVehicles: asStringArray(raw.supportedVehicles, ["Sedan", "SUV", "Truck"]),
    rating: asNumber(raw.rating, 4.9),
    reviewCount: asNumber(raw.reviewCount, 45),
    thumbnail,
    image: thumbnail,
    images: orderedImages,
    shortDescription: asString(raw.subtitle, asString(raw.shortDescription, "")),
    specs:
      fixSpecsRecord(raw.specs) || {
        "সার্ভিস সময়": asString(raw.duration, "45 Mins"),
        "ওয়ারেন্টি": asString(raw.warranty, "Service Warranty"),
        "পরবর্তী ইন্টারভাল": asString(raw.recommendedInterval, "Every 5,000 KM"),
        "সার্ভিস প্যাকেজ": asString(raw.badge, "Verified"),
      },
    richContent: asString(raw.richContent, ""),
    includedItems: asStringArray(raw.includedItems),
    workflowSteps: Array.isArray(raw.workflowSteps)
      ? (raw.workflowSteps as { title: string; detail: string }[])
      : [],
    benefits: asStringArray(raw.benefits),
    addons: Array.isArray(raw.addons) ? (raw.addons as ServiceAddon[]) : [],
    reviews: Array.isArray(raw.reviews) ? (raw.reviews as ServiceReview[]) : [],
  };
}

export async function getStorefrontData(): Promise<StorefrontData> {
  const db = await readRawStoreDatabase();

  const heroSlides = (db.heroSlides || [])
    .filter((s) => s.active !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const categories = db.categories || [];
  const brands = (db.brands || []).filter((b) => b.active !== false);
  const bodyTypes = (db.bodyTypes || []).filter((b) => b.active !== false);

  const cars = (db.cars || []).filter((c) => c.active !== false).map(mapAdminCar);
  const parts = (db.parts || []).map(mapAdminPart);
  const accessories = (db.accessories || []).map(mapAdminPart);
  const services = (db.services || []).filter((s) => s.active !== false).map(mapAdminService);
  const testimonials = (db.testimonials || []).filter((t) => t.active !== false);
  const engineers = (db.engineers || []).filter((e) => e.active !== false);
  const gallery = (db.gallery || [])
    .filter((g) => g.active !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  return {
    heroSlides,
    categories,
    brands,
    bodyTypes,
    cars,
    parts,
    accessories,
    services,
    testimonials,
    engineers,
    gallery,
  };
}

export async function getStorefrontDataCached(): Promise<StorefrontData> {
  "use cache";
  cacheLife({ revalidate: 5 });
  return getStorefrontData();
}
