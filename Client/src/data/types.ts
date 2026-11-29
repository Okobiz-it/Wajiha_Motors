export type CarCondition = "New" | "Refurbished";
export type VehicleType = "SUV" | "Sedan" | "Hatchback" | "Truck" | "Coupe";
export type TransmissionType = "Automatic" | "Manual";
export type FuelType = "Gasoline" | "Hybrid" | "Electric" | "Diesel";

export interface CarInspectionItem {
  system: string;
  score: string;
  status: "Passed" | "Certified" | "Replaced";
  notes: string;
}

export interface Car {
  id: string;
  slug: string;
  name: string;
  year: number;
  make: string;
  model: string;
  condition: CarCondition;
  vehicleType: VehicleType;
  price: number;
  originalPrice?: number;
  mileage: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  engine: string;
  drivetrain: string;
  horsepower: string;
  exteriorColor: string;
  interiorColor: string;
  vin: string;
  warranty: string;
  featured?: boolean;
  images: string[];
  highlights: string[];
  specs: Record<string, string>;
  inspectionReport: CarInspectionItem[];
  description: string;
}

export type PartCategory =
  | "Wheels & Tires"
  | "Brakes & Rotors"
  | "Headlights & Lighting"
  | "Fluids & Chemicals"
  | "Suspension"
  | "Interiors";

export interface PartReview {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CarPart {
  id: string;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  category: PartCategory;
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  trending?: boolean;
  images: string[];
  shortDescription: string;
  compatibleMakes: string[];
  compatibleModels: string[];
  compatibleEngines: string[];
  specs: Record<string, string>;
  reviews: PartReview[];
}

export type ServiceCategory =
  | "Car Wash"
  | "Detailing & Wax"
  | "Mechanical Service"
  | "Value Combos";

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface ServiceReview {
  id: string;
  author: string;
  avatar: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
}

export interface AutoService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  badge?: string;
  savingsLabel?: string;
  highlighted?: boolean;
  basePrice: number;
  duration: string;
  warranty: string;
  recommendedInterval: string;
  rating: number;
  reviewCount: number;
  image: string;
  images?: string[];
  shortDescription: string;
  includedItems: string[];
  workflowSteps: { title: string; detail: string }[];
  benefits: string[];
  addons: ServiceAddon[];
  reviews: ServiceReview[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  vehicle: string;
  rating: number;
  quote: string;
  serviceType: string;
  avatar: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}
