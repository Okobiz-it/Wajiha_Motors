export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  active: boolean;
  order: number;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  vertical: "Cars" | "Parts" | "Services";
  active: boolean;
  subcategories: string[];
}

export interface AdminBrand {
  id: string;
  name: string;
  country: string;
  type: "Vehicles" | "Parts" | "Vehicles & Parts";
  active: boolean;
}

export interface AdminCar {
  id: string;
  name: string;
  year: number;
  make: string;
  model: string;
  condition: "New" | "Refurbished";
  vehicleType: string;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: string;
  engine: string;
  horsepower: string;
  image: string;
  active: boolean;
}

export interface AdminPart {
  id: string;
  name: string;
  sku: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  mrp: number;
  stockCount: number;
  inStock: boolean;
  image: string;
}

export interface AdminService {
  id: string;
  name: string;
  category: string;
  badge: string;
  basePrice: number;
  duration: string;
  warranty: string;
  image: string;
  active: boolean;
}

export interface AdminInquiry {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  type: string;
  subject: string;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "RESOLVED";
  createdAt: string;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  phone: string;
  zone: "Inside Dhaka" | "Outside Dhaka";
  area: string;
  paymentMethod: "bKash" | "Nagad";
  trxId: string;
  itemsSummary: string;
  total: number;
  status: "PENDING_VERIFICATION" | "DISPATCHED" | "DELIVERED";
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
}

export interface AdminDatabase {
  siteSettings: SiteSettings;
  heroSlides: HeroSlide[];
  categories: AdminCategory[];
  brands: AdminBrand[];
  cars: AdminCar[];
  parts: AdminPart[];
  services: AdminService[];
  inquiries: AdminInquiry[];
  orders: AdminOrder[];
}
