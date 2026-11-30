import dns from "dns";
import mongoose from "mongoose";

interface CachedMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as unknown as { _wmMongoose?: CachedMongoose };

const cached: CachedMongoose = globalForMongoose._wmMongoose || {
  conn: null,
  promise: null,
};

globalForMongoose._wmMongoose = cached;

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

/**
 * Resolves mongodb+srv:// URIs via a fresh Google/Cloudflare DNS Resolver when
 * local Windows DNS refuses SRV queries, producing a direct mongodb:// URI.
 */
async function resolveDirectMongoUri(uri: string): Promise<string> {
  if (!uri.startsWith("mongodb+srv://")) return uri;
  try {
    const parsed = new URL(uri);
    const srvHost = parsed.hostname;
    const resolver = new dns.promises.Resolver();
    resolver.setServers(["8.8.8.8", "1.1.1.1"]);

    const [srvRecords, txtRecords] = await Promise.all([
      resolver.resolveSrv(`_mongodb._tcp.${srvHost}`),
      resolver.resolveTxt(srvHost).catch(() => [] as string[][]),
    ]);

    if (!srvRecords || srvRecords.length === 0) return uri;

    const hosts = srvRecords.map((r) => `${r.name}:${r.port}`).join(",");
    const auth =
      parsed.username || parsed.password
        ? `${parsed.username}:${parsed.password}@`
        : "";
    const dbPath = parsed.pathname && parsed.pathname !== "/" ? parsed.pathname : "/wajiah_motors";

    const params = new URLSearchParams(parsed.search);
    for (const chunk of txtRecords) {
      const joined = chunk.join("");
      const txtParams = new URLSearchParams(joined);
      txtParams.forEach((v, k) => {
        if (!params.has(k)) params.set(k, v);
      });
    }
    if (!params.has("ssl") && !params.has("tls")) {
      params.set("tls", "true");
    }

    return `mongodb://${auth}${hosts}${dbPath}?${params.toString()}`;
  } catch {
    return uri;
  }
}

/**
 * Connects to MongoDB via Mongoose with connection caching across hot reloads.
 */
export async function connectMongo(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;

  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = resolveDirectMongoUri(uri).then((resolved) =>
      mongoose.connect(resolved, {
        bufferCommands: false,
        maxPoolSize: 10,
      })
    );
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
}
