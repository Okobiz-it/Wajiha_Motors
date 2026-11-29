import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { AdminDatabase } from "@/types/admin";

const DB_PATH = path.resolve(process.cwd(), "..", "shared-data", "db.json");

const DEFAULT_CARS = [
  {
    id: "car-1",
    name: "Toyota RAV4 Hybrid XLE",
    year: 2024,
    make: "Toyota",
    model: "RAV4",
    condition: "New" as const,
    vehicleType: "SUV",
    mileage: 18,
    transmission: "Automatic" as const,
    fuelType: "Hybrid",
    engine: "2.5L 4-Cyl Hybrid",
    horsepower: "219 HP",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
  {
    id: "car-2",
    name: "BMW 330i M Sport",
    year: 2022,
    make: "BMW",
    model: "330i",
    condition: "Refurbished" as const,
    vehicleType: "Sedan",
    mileage: 22400,
    transmission: "Automatic" as const,
    fuelType: "Gasoline",
    engine: "2.0L TwinPower Turbo",
    horsepower: "255 HP",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
  {
    id: "car-3",
    name: "Mercedes-AMG C43 Coupe",
    year: 2024,
    make: "Mercedes-Benz",
    model: "AMG C43",
    condition: "New" as const,
    vehicleType: "Coupe",
    mileage: 12,
    transmission: "Automatic" as const,
    fuelType: "Gasoline",
    engine: "2.0L Handcrafted Turbo",
    horsepower: "402 HP",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
  {
    id: "car-4",
    name: "Honda Civic Type R",
    year: 2023,
    make: "Honda",
    model: "Civic Type R",
    condition: "Refurbished" as const,
    vehicleType: "Hatchback",
    mileage: 11200,
    transmission: "Manual" as const,
    fuelType: "Gasoline",
    engine: "2.0L VTEC Turbo",
    horsepower: "315 HP",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
];

const DEFAULT_PARTS = [
  {
    id: "part-1",
    name: "Brembo Xtra Drilled Brake Rotor Pair",
    sku: "FT-BRK-0941",
    brand: "Brembo",
    category: "Brakes & Rotors",
    subcategory: "Drilled Rotors",
    price: 189.99,
    mrp: 249.0,
    stockCount: 18,
    inStock: true,
    image: "https://plus.unsplash.com/premium_photo-1683141586561-778441f982d0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "part-2",
    name: "BBS Flow-Formed 19\" Matte Alloy Wheels (Set of 4)",
    sku: "FT-WHL-2204",
    brand: "BBS",
    category: "Wheels & Tires",
    subcategory: "Alloy Wheels",
    price: 1299.0,
    mrp: 1599.0,
    stockCount: 7,
    inStock: true,
    image: "https://plus.unsplash.com/premium_photo-1663039886835-72e12078815b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "part-3",
    name: "OSRAM Night Breaker Matrix LED Headlight Kit",
    sku: "FT-LGT-4012",
    brand: "OSRAM",
    category: "Headlights & Lighting",
    subcategory: "Matrix LED",
    price: 349.5,
    mrp: 429.0,
    stockCount: 24,
    inStock: true,
    image: "https://images.unsplash.com/photo-1641161544904-afccf9fb7dac?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "part-4",
    name: "Mobil 1 Extended Performance 5W-30 Synthetic (6-Qt Kit)",
    sku: "FT-FLD-1180",
    brand: "Mobil 1",
    category: "Fluids & Chemicals",
    subcategory: "Synthetic Motor Oil",
    price: 54.99,
    mrp: 72.0,
    stockCount: 65,
    inStock: true,
    image: "https://plus.unsplash.com/premium_photo-1682141708282-3a4f7023e1bb?auto=format&fit=crop&w=1200&q=80",
  },
];

const DEFAULT_SERVICES = [
  {
    id: "srv-1",
    name: "Standard Express Car Wash",
    category: "Car Wash",
    badge: "Quick Clean",
    basePrice: 1200,
    duration: "30 Mins",
    warranty: "Spot-Free Guarantee",
    image: "https://plus.unsplash.com/premium_photo-1661501041641-3e731115e687?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
  {
    id: "srv-2",
    name: "Major Preventive Service",
    category: "Mechanical Service",
    badge: "OEM Certified",
    basePrice: 4500,
    duration: "90 Mins",
    warranty: "12-Mo / 15,000 km",
    image: "https://plus.unsplash.com/premium_photo-1661575449486-48a42993f78a?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
  {
    id: "srv-3",
    name: "Ultimate Wash & Service Combo",
    category: "Value Combos",
    badge: "Best Value",
    basePrice: 6500,
    duration: "2.5 Hours",
    warranty: "12-Mo / 15,000 km",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    active: true,
  },
];

async function readDb(): Promise<AdminDatabase> {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Partial<AdminDatabase>;
  return {
    siteSettings: parsed.siteSettings!,
    heroSlides: parsed.heroSlides || [],
    categories: parsed.categories || [],
    brands: parsed.brands || [],
    cars: parsed.cars && parsed.cars.length > 0 ? parsed.cars : DEFAULT_CARS,
    parts: parsed.parts && parsed.parts.length > 0 ? parsed.parts : DEFAULT_PARTS,
    services: parsed.services && parsed.services.length > 0 ? parsed.services : DEFAULT_SERVICES,
    inquiries: parsed.inquiries || [],
    orders: parsed.orders || [],
  };
}

export async function GET() {
  try {
    const db = await readDb();
    return NextResponse.json(db);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as AdminDatabase;
    await fs.writeFile(DB_PATH, JSON.stringify(body, null, 2), "utf-8");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
