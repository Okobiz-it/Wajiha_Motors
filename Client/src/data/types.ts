export type CarCondition = "New" | "Refurbished";
export type VehicleType = "SUV" | "Sedan" | "Hatchback" | "Truck" | "Coupe" | (string & {});
export type CarUsageType = "Passenger" | "Commercial";
export type TransmissionType = "Automatic" | "Manual";
export type FuelType = "Gasoline" | "Hybrid" | "Electric" | "Diesel" | (string & {});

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
  usageType?: CarUsageType;
  price: number;
  originalPrice?: number;
  mileage: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  seatCount?: string;
  payload?: string;
  bodyLength?: string;
  torque?: string;
  tireSize?: string;
  engine: string;
  drivetrain: string;
  horsepower: string;
  exteriorColor: string;
  interiorColor: string;
  vin: string;
  warranty: string;
  featured?: boolean;
  thumbnail?: string;
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  brochureUrl?: string;
  highlights: string[];
  specs: Record<string, string>;
  inspectionReport: CarInspectionItem[];
  description: string;
  richContent?: string;
}

export type PartCategory =
  | "Wheels & Tires"
  | "Brakes & Rotors"
  | "Headlights & Lighting"
  | "Fluids & Chemicals"
  | "Suspension"
  | "Interiors"
  | (string & {});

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
  subtitle?: string;
  sku: string;
  brand: string;
  category: PartCategory;
  price: number;
  mrp: number;
  discountType?: "none" | "percent" | "fixed";
  discountValue?: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  trending?: boolean;
  thumbnail?: string;
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  shortDescription: string;
  compatibleMakes: string[];
  compatibleModels: string[];
  compatibleEngines: string[];
  specs: Record<string, string>;
  richContent?: string;
  reviews: PartReview[];
}

export type ServiceCategory =
  | "Car Wash"
  | "Detailing & Wax"
  | "Mechanical Service"
  | "Value Combos"
  | (string & {});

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
  subtitle?: string;
  category: ServiceCategory;
  badge?: string;
  savingsLabel?: string;
  highlighted?: boolean;
  featured?: boolean;
  basePrice?: number;
  duration: string;
  warranty: string;
  recommendedInterval: string;
  supportedVehicles?: string[];
  rating: number;
  reviewCount: number;
  thumbnail?: string;
  image: string;
  images?: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  shortDescription: string;
  specs?: Record<string, string>;
  richContent?: string;
  includedItems: string[];
  workflowSteps: { title: string; detail: string }[];
  benefits: string[];
  addons: ServiceAddon[];
  reviews: ServiceReview[];
}

export interface StoreHeroSlide {
  id: string;
  image: string;
  active: boolean;
  order: number;
  badge?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface StoreBrand {
  id: string;
  name: string;
  tagline?: string;
  country: string;
  type: "Vehicles" | "Parts" | "Accessories" | "Vehicles & Parts" | "All";
  logo?: string;
  showOnHome?: boolean;
  active: boolean;
}

export interface StoreBodyType {
  id: string;
  name: string;
  active: boolean;
}

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  vertical: "Cars" | "Parts" | "Accessories" | "Services";
  active: boolean;
  subcategories: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  vehicle: string;
  rating: number;
  quote: string;
  serviceType: string;
  avatar?: string;
  active?: boolean;
}

export interface StoreEngineer {
  id: string;
  name: string;
  designation: string;
  image?: string;
  active?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  order?: number;
  active?: boolean;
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
