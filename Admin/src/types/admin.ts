export interface HeroSlide {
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

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  vertical: "Cars" | "Parts" | "Accessories" | "Services";
  active: boolean;
  subcategories: string[];
}

export interface AdminBrand {
  id: string;
  name: string;
  tagline?: string;
  logo?: string;
  country: string;
  type: "Vehicles" | "Parts" | "Accessories" | "Vehicles & Parts" | "All";
  showOnHome?: boolean;
  active: boolean;
}

export interface AdminBodyType {
  id: string;
  name: string;
  active: boolean;
}

export interface AdminCar {
  id: string;
  slug: string;
  name: string;
  year: number;
  make: string;
  model: string;
  usageType: string;
  condition: "New" | "Refurbished";
  vehicleType: string;
  price?: number;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: string;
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
  featured: boolean;
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  brochureUrl?: string;
  thumbnail: string;
  image?: string;
  specs: Record<string, string>;
  richContent: string;
  description: string;
  active: boolean;
}

export type DiscountType = "none" | "percent" | "fixed";

export interface AdminPart {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  sku: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  mrp: number;
  discountType?: DiscountType;
  discountValue?: number;
  discountPercent: number;
  stockCount: number;
  inStock: boolean;
  featured: boolean;
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  thumbnail: string;
  image?: string;
  specs: Record<string, string>;
  richContent: string;
  compatibleMakes?: string[];
  compatibleModels?: string[];
  compatibleEngines?: string[];
}

export interface AdminService {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  badge?: string;
  duration: string;
  warranty?: string;
  recommendedInterval?: string;
  supportedVehicles?: string[];
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  thumbnail: string;
  image?: string;
  specs: Record<string, string>;
  richContent: string;
  featured: boolean;
  active: boolean;
}

export interface AdminGalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  order: number;
  active: boolean;
}

export interface AdminTestimonial {
  id: string;
  name: string;
  role: string;
  vehicle: string;
  rating: number;
  quote: string;
  serviceType: string;
  active: boolean;
}

export interface AdminEngineer {
  id: string;
  name: string;
  designation: string;
  image?: string;
  active: boolean;
}

export interface AdminInquiry {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  address?: string;
  carModel?: string;
  carRegNo?: string;
  preferredDate?: string;
  preferredTime?: string;
  type: "Car Booking" | "Test Drive" | "Service Booking" | "Contact Message" | string;
  subject: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESOLVED";
  createdAt: string;
}

export interface OrderItem {
  id?: string;
  name: string;
  sku?: string;
  category?: string;
  image?: string;
  quantity: number;
  unitPrice: number;
  mrp?: number;
  total: number;
}

export type OrderStatus = "PENDING" | "OK" | "DECLINED";

export interface AdminOrder {
  id: string;
  customerName: string;
  phone: string;
  zone: "Inside Dhaka" | "Outside Dhaka";
  division?: string;
  area: string;
  address?: string;
  paymentMethod: "bKash" | "Nagad";
  walletNumber?: string;
  trxId: string;
  itemsSummary: string;
  items?: OrderItem[];
  subtotal?: number;
  discountAmount?: number;
  deliveryFee?: number;
  total: number;
  status: OrderStatus;
  verifiedAt?: string;
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  hotline: string;
  phone: string;
  email: string;
  address: string;
  bkashMerchant: string;
  nagadMerchant: string;
  insideDhakaFee: number;
  outsideDhakaFee: number;
  receiptBanner?: string;
}

export interface AdminDatabase {
  siteSettings: SiteSettings;
  heroSlides: HeroSlide[];
  categories: AdminCategory[];
  brands: AdminBrand[];
  bodyTypes: AdminBodyType[];
  cars: AdminCar[];
  parts: AdminPart[];
  accessories: AdminPart[];
  services: AdminService[];
  testimonials: AdminTestimonial[];
  engineers: AdminEngineer[];
  gallery: AdminGalleryItem[];
  inquiries: AdminInquiry[];
  orders: AdminOrder[];
}
