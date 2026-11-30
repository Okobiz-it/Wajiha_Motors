import mongoose, { Model, Schema } from "mongoose";
import type { AdminDatabase } from "@/types/admin";

export interface StoreDocument {
  key: string;
  data: AdminDatabase;
  updatedAt: Date;
}

const StoreSchema = new Schema<StoreDocument>(
  {
    key: { type: String, required: true, unique: true, default: "wajiha-motors-main" },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const StoreModel: Model<StoreDocument> =
  mongoose.models.StoreDocument || mongoose.model<StoreDocument>("StoreDocument", StoreSchema);

// Also expose normalized collection schemas so MongoDB collections stay cleanly structured
const HeroSlideSchema = new Schema(
  {
    id: String,
    image: String,
    active: Boolean,
    order: Number,
  },
  { strict: false, timestamps: true }
);

const BrandSchema = new Schema(
  {
    id: String,
    name: String,
    logo: String,
    tagline: String,
    country: String,
    type: String,
    showOnHome: Boolean,
    active: Boolean,
  },
  { strict: false, timestamps: true }
);

const VehicleSchema = new Schema(
  {
    id: String,
    slug: String,
    name: String,
    usageType: String,
    make: String,
    vehicleType: String,
    condition: String,
    featured: Boolean,
  },
  { strict: false, timestamps: true }
);

const ProductSchema = new Schema(
  {
    id: String,
    slug: String,
    name: String,
    brand: String,
    category: String,
    price: Number,
    mrp: Number,
    featured: Boolean,
  },
  { strict: false, timestamps: true }
);

const ServiceSchema = new Schema(
  {
    id: String,
    slug: String,
    name: String,
    category: String,
    basePrice: Number,
    featured: Boolean,
  },
  { strict: false, timestamps: true }
);

const InquirySchema = new Schema(
  {
    id: String,
    customerName: String,
    phone: String,
    type: String,
    status: String,
  },
  { strict: false, timestamps: true }
);

export const HeroSlideModel =
  mongoose.models.HeroSlide || mongoose.model("HeroSlide", HeroSlideSchema);
export const BrandModel = mongoose.models.Brand || mongoose.model("Brand", BrandSchema);
export const VehicleModel = mongoose.models.Vehicle || mongoose.model("Vehicle", VehicleSchema);
export const PartModel = mongoose.models.Part || mongoose.model("Part", ProductSchema);
export const AccessoryModel =
  mongoose.models.Accessory || mongoose.model("Accessory", ProductSchema);
export const ServiceModel = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
export const InquiryModel = mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);
