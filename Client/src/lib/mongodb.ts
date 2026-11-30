import dns from "dns";
import mongoose, { Model, Schema } from "mongoose";

interface CachedMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as unknown as { _wmClientMongoose?: CachedMongoose };

const cached: CachedMongoose = globalForMongoose._wmClientMongoose || {
  conn: null,
  promise: null,
};

globalForMongoose._wmClientMongoose = cached;

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

/**
 * Connects to MongoDB via Mongoose with connection caching for Client storefront & APIs.
 */
export async function connectMongo(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri || !uri.trim()) return null;

  if (cached.conn) return cached.conn;
  if (uri.startsWith("mongodb+srv://")) {
    try {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch {
      // ignore if restricted environment
    }
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export interface StoreDocumentRecord {
  key: string;
  data: Record<string, unknown>;
  updatedAt: Date;
}

const StoreSchema = new Schema<StoreDocumentRecord>(
  {
    key: { type: String, required: true, unique: true, default: "wajiha-motors-main" },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const StoreModel: Model<StoreDocumentRecord> =
  mongoose.models.StoreDocument || mongoose.model<StoreDocumentRecord>("StoreDocument", StoreSchema);
