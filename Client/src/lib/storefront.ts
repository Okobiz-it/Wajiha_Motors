import { promises as fs } from "fs";
import path from "path";
import type {
  AutoService,
  Car,
  CarPart,
  StoreBodyType,
  StoreBrand,
  StoreCategory,
  StoreHeroSlide,
} from "@/data/types";
import { CARS } from "@/data/cars";
import { CAR_PARTS } from "@/data/parts";
import { CAR_ACCESSORIES } from "@/data/accessories";
import { AUTO_SERVICES } from "@/data/services";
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
}

const DEFAULT_HERO_SLIDES: StoreHeroSlide[] = [
  {
    id: "slide-1",
    title: "ওয়াজিহা মোটরস - সার্ভিস, জেনুইন পার্টস ও এক্সপার্ট কেয়ার",
    image: "/images/hero-banner.jpg",
    active: true,
    order: 1,
  },
];

const DEFAULT_BODY_TYPES: StoreBodyType[] = [
  { id: "bt-1", name: "SUV", active: true },
  { id: "bt-2", name: "Sedan", active: true },
  { id: "bt-3", name: "Hatchback", active: true },
  { id: "bt-4", name: "Truck", active: true },
  { id: "bt-5", name: "Coupe", active: true },
];

export async function readRawStoreDatabase(): Promise<RawStoreDatabase> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const doc = await StoreModel.findOne({ key: "wajiha-motors-main" }).lean();
      if (doc?.data) {
        return doc.data as RawStoreDatabase;
      }
    } catch (err) {
      console.error("MongoDB read error (Client fallback to db.json):", err);
    }
  }

  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(raw) as RawStoreDatabase;
  } catch {
    return {};
  }
}

export async function updateRawStoreDatabase(
  mutator: (db: RawStoreDatabase) => RawStoreDatabase
): Promise<RawStoreDatabase> {
  const current = await readRawStoreDatabase();
  const next = mutator(current);

  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(next, null, 2), "utf-8");

  if (isMongoConfigured()) {
    try {
      await connectMongo();
      await StoreModel.findOneAndUpdate(
        { key: "wajiha-motors-main" },
        { key: "wajiha-motors-main", data: next },
        { upsert: true, new: true }
      );
    } catch (err) {
      console.error("MongoDB write error (Client):", err);
    }
  }

  return next;
}

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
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

function mapAdminCar(raw: Record<string, unknown>, fallbackCar?: Car): Car {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages = rawImages.length > 0 ? rawImages : singleImage ? [singleImage] : fallbackCar?.images || [];
  const thumbnail = asString(raw.thumbnail) || fallbackCar?.thumbnail || baseImages[0] || "/images/hero-banner.jpg";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  const vehicleType = asString(raw.vehicleType, fallbackCar?.vehicleType || "SUV");
  const usageType =
    raw.usageType === "Commercial" || raw.usageType === "Passenger"
      ? raw.usageType
      : fallbackCar?.usageType || (vehicleType === "Truck" ? "Commercial" : "Passenger");

  return {
    id: asString(raw.id, fallbackCar?.id || `car-${Date.now()}`),
    slug: asString(raw.slug, fallbackCar?.slug || asString(raw.id)),
    name: asString(raw.name, fallbackCar?.name || "Vehicle"),
    year: asNumber(raw.year, fallbackCar?.year || 2025),
    make: asString(raw.make, fallbackCar?.make || "Toyota"),
    model: asString(raw.model, fallbackCar?.model || ""),
    condition: raw.condition === "Refurbished" ? "Refurbished" : "New",
    vehicleType,
    usageType,
    price: asNumber(raw.price, fallbackCar?.price || 0),
    originalPrice: typeof raw.originalPrice === "number" ? raw.originalPrice : fallbackCar?.originalPrice,
    mileage: asNumber(raw.mileage, fallbackCar?.mileage ?? 0),
    transmission: raw.transmission === "Manual" ? "Manual" : "Automatic",
    fuelType: asString(raw.fuelType, fallbackCar?.fuelType || "Hybrid"),
    engine: asString(raw.engine, fallbackCar?.engine || "2.0L Turbo"),
    drivetrain: asString(raw.drivetrain, fallbackCar?.drivetrain || "FWD"),
    horsepower: asString(raw.horsepower, fallbackCar?.horsepower || "180 HP"),
    exteriorColor: asString(raw.exteriorColor, fallbackCar?.exteriorColor || "Pearl White"),
    interiorColor: asString(raw.interiorColor, fallbackCar?.interiorColor || "Black"),
    vin: asString(raw.vin, fallbackCar?.vin || "N/A"),
    warranty: asString(raw.warranty, fallbackCar?.warranty || "1 Year Official Warranty"),
    featured: typeof raw.featured === "boolean" ? raw.featured : Boolean(fallbackCar?.featured),
    thumbnail,
    images: orderedImages.length > 0 ? orderedImages : ["/images/hero-banner.jpg"],
    highlights: asStringArray(raw.highlights, fallbackCar?.highlights || []),
    specs:
      raw.specs && typeof raw.specs === "object"
        ? (raw.specs as Record<string, string>)
        : fallbackCar?.specs || {},
    inspectionReport: fallbackCar?.inspectionReport || [],
    description: asString(raw.description, fallbackCar?.description || ""),
    richContent: asString(raw.richContent, fallbackCar?.richContent || ""),
  };
}

function mapAdminPart(raw: Record<string, unknown>, fallbackPart?: CarPart): CarPart {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages =
    rawImages.length > 0 ? rawImages : singleImage ? [singleImage] : fallbackPart?.images || [];
  const thumbnail =
    asString(raw.thumbnail) || fallbackPart?.thumbnail || baseImages[0] || "/images/hero-banner.jpg";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  const mrp = asNumber(raw.mrp, fallbackPart?.mrp || 0);
  const price = asNumber(raw.price, fallbackPart?.price || mrp);
  const discountPercent =
    typeof raw.discountPercent === "number"
      ? raw.discountPercent
      : mrp > price
        ? Math.round(((mrp - price) / mrp) * 100)
        : 0;

  return {
    id: asString(raw.id, fallbackPart?.id || `part-${Date.now()}`),
    slug: asString(raw.slug, fallbackPart?.slug || asString(raw.id)),
    name: asString(raw.name, fallbackPart?.name || "Auto Part"),
    subtitle: asString(raw.subtitle, fallbackPart?.subtitle || fallbackPart?.shortDescription || ""),
    sku: asString(raw.sku, fallbackPart?.sku || "WM-SKU"),
    brand: asString(raw.brand, fallbackPart?.brand || "OEM"),
    category: asString(raw.category, fallbackPart?.category || "Brakes & Rotors"),
    price,
    mrp,
    discountPercent,
    rating: asNumber(raw.rating, fallbackPart?.rating || 4.8),
    reviewCount: asNumber(raw.reviewCount, fallbackPart?.reviewCount || 12),
    inStock: typeof raw.inStock === "boolean" ? raw.inStock : true,
    stockCount: asNumber(raw.stockCount, fallbackPart?.stockCount ?? 10),
    trending:
      typeof raw.featured === "boolean"
        ? raw.featured
        : typeof raw.trending === "boolean"
          ? raw.trending
          : Boolean(fallbackPart?.trending),
    thumbnail,
    images: orderedImages.length > 0 ? orderedImages : ["/images/hero-banner.jpg"],
    shortDescription: asString(
      raw.subtitle,
      asString(raw.shortDescription, fallbackPart?.shortDescription || "")
    ),
    compatibleMakes: asStringArray(raw.compatibleMakes, fallbackPart?.compatibleMakes || ["Toyota", "Honda"]),
    compatibleModels: asStringArray(raw.compatibleModels, fallbackPart?.compatibleModels || ["Universal Fit"]),
    compatibleEngines: asStringArray(raw.compatibleEngines, fallbackPart?.compatibleEngines || ["Standard"]),
    specs:
      raw.specs && typeof raw.specs === "object"
        ? (raw.specs as Record<string, string>)
        : fallbackPart?.specs || {},
    richContent: asString(raw.richContent, fallbackPart?.richContent || ""),
    reviews: fallbackPart?.reviews || [],
  };
}

function mapAdminService(raw: Record<string, unknown>, fallbackSrv?: AutoService): AutoService {
  const rawImages = asStringArray(raw.images);
  const singleImage = asString(raw.image);
  const baseImages =
    rawImages.length > 0
      ? rawImages
      : singleImage
        ? [singleImage]
        : fallbackSrv?.images || (fallbackSrv?.image ? [fallbackSrv.image] : []);
  const thumbnail =
    asString(raw.thumbnail) || fallbackSrv?.thumbnail || baseImages[0] || "/images/hero-banner.jpg";
  const orderedImages = orderWithThumbnail(baseImages, thumbnail);

  return {
    id: asString(raw.id, fallbackSrv?.id || `srv-${Date.now()}`),
    slug: asString(raw.slug, fallbackSrv?.slug || asString(raw.id)),
    name: asString(raw.name, fallbackSrv?.name || "Auto Service"),
    subtitle: asString(raw.subtitle, fallbackSrv?.subtitle || fallbackSrv?.shortDescription || ""),
    category: asString(raw.category, fallbackSrv?.category || "Car Wash"),
    badge: asString(raw.badge, fallbackSrv?.badge || "Certified Care"),
    savingsLabel: fallbackSrv?.savingsLabel,
    highlighted: Boolean(raw.featured ?? fallbackSrv?.highlighted),
    featured: Boolean(raw.featured ?? fallbackSrv?.featured ?? fallbackSrv?.highlighted),
    basePrice: asNumber(raw.basePrice, fallbackSrv?.basePrice || 1500),
    duration: asString(raw.duration, fallbackSrv?.duration || "45 Mins"),
    warranty: asString(raw.warranty, fallbackSrv?.warranty || "Service Warranty"),
    recommendedInterval: asString(raw.recommendedInterval, fallbackSrv?.recommendedInterval || "Every 5,000 KM"),
    rating: asNumber(raw.rating, fallbackSrv?.rating || 4.9),
    reviewCount: asNumber(raw.reviewCount, fallbackSrv?.reviewCount || 45),
    thumbnail,
    image: thumbnail,
    images: orderedImages.length > 0 ? orderedImages : ["/images/hero-banner.jpg"],
    shortDescription: asString(
      raw.subtitle,
      asString(raw.shortDescription, fallbackSrv?.shortDescription || "")
    ),
    specs:
      raw.specs && typeof raw.specs === "object"
        ? (raw.specs as Record<string, string>)
        : fallbackSrv?.specs || {
            "সার্ভিস সময়": asString(raw.duration, fallbackSrv?.duration || "45 Mins"),
            "ওয়ারেন্টি": asString(raw.warranty, fallbackSrv?.warranty || "Service Warranty"),
            "পরবর্তী ইন্টারভাল": asString(
              raw.recommendedInterval,
              fallbackSrv?.recommendedInterval || "Every 5,000 KM"
            ),
            "সার্ভিস প্যাকেজ": asString(raw.badge, fallbackSrv?.badge || "Verified"),
          },
    richContent: asString(raw.richContent, fallbackSrv?.richContent || ""),
    includedItems: asStringArray(raw.includedItems, fallbackSrv?.includedItems || []),
    workflowSteps: fallbackSrv?.workflowSteps || [],
    benefits: fallbackSrv?.benefits || [],
    addons: fallbackSrv?.addons || [],
    reviews: fallbackSrv?.reviews || [],
  };
}

/**
 * Loads live CMS storefront data from MongoDB (if configured) or shared-data/db.json.
 */
export async function getStorefrontData(): Promise<StorefrontData> {
  const db = await readRawStoreDatabase();

  const heroSlides =
    db.heroSlides && db.heroSlides.length > 0
      ? db.heroSlides.filter((s) => s.active !== false).sort((a, b) => (a.order || 0) - (b.order || 0))
      : DEFAULT_HERO_SLIDES;

  const categories = db.categories || [];
  const brands = (db.brands || []).filter((b) => b.active !== false);
  const bodyTypes =
    db.bodyTypes && db.bodyTypes.length > 0
      ? db.bodyTypes.filter((b) => b.active !== false)
      : DEFAULT_BODY_TYPES;

  const carById = new Map(CARS.map((c) => [c.id, c]));
  const partById = new Map(CAR_PARTS.map((p) => [p.id, p]));
  const accById = new Map(CAR_ACCESSORIES.map((a) => [a.id, a]));
  const srvById = new Map(AUTO_SERVICES.map((s) => [s.id, s]));

  const cars = Array.isArray(db.cars)
    ? db.cars
        .filter((c) => c.active !== false)
        .map((c) => mapAdminCar(c, carById.get(asString(c.id))))
    : CARS;

  const parts = Array.isArray(db.parts)
    ? db.parts.map((p) => mapAdminPart(p, partById.get(asString(p.id))))
    : CAR_PARTS;

  const accessories = Array.isArray(db.accessories)
    ? db.accessories.map((a) => mapAdminPart(a, accById.get(asString(a.id))))
    : CAR_ACCESSORIES;

  const services = Array.isArray(db.services)
    ? db.services
        .filter((s) => s.active !== false)
        .map((s) => mapAdminService(s, srvById.get(asString(s.id))))
    : AUTO_SERVICES;

  return {
    heroSlides: heroSlides.length > 0 ? heroSlides : DEFAULT_HERO_SLIDES,
    categories,
    brands,
    bodyTypes,
    cars,
    parts,
    accessories,
    services,
  };
}
