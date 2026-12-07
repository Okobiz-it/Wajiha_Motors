import crypto from "crypto";
import mongoose, { Model, Schema } from "mongoose";
import { cookies } from "next/headers";
import { connectMongo, isMongoConfigured } from "./mongodb";

export const ADMIN_COOKIE_NAME = "wm_admin_token";

export interface AdminSessionUser {
  sub: string;
  email: string;
  name: string;
  role: string;
}

interface AdminUserDoc {
  email: string;
  name: string;
  role: string;
  passwordSalt: string;
  passwordHash: string;
}

const AdminUserSchema = new Schema<AdminUserDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true },
    role: { type: String, required: true, default: "Super Admin" },
    passwordSalt: { type: String, required: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

const AdminUserModel: Model<AdminUserDoc> =
  mongoose.models.AdminUser || mongoose.model<AdminUserDoc>("AdminUser", AdminUserSchema);

function getJwtSecret(): string {
  const fromEnv = process.env.JWT_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 16) return fromEnv;
  // Deterministic fallback derived cleanly for local environments without JWT_SECRET set
  return crypto
    .createHash("sha256")
    .update(process.env.MONGODB_URI || "wajiah-motors-local-jwt-key")
    .digest("hex");
}

export function getDemoAdminConfig() {
  return {
    email: (process.env.ADMIN_DEMO_EMAIL || "hossenrafaet@gmail.com").trim().toLowerCase(),
    password: process.env.ADMIN_DEMO_PASSWORD || "admin123",
    name: "Super Admin",
    role: "Control Desk Admin",
  };
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function verifyPassword(password: string, salt: string, storedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(storedHash, "hex");
  if (derived.length !== target.length) return false;
  return crypto.timingSafeEqual(derived, target);
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "==".slice(0, (4 - (input.length % 4)) % 4);
  return Buffer.from(padded, "base64");
}

/**
 * Signs an HS256 JWT for an authenticated Admin session.
 */
export function signAdminJwt(user: AdminSessionUser, ttlSeconds = 60 * 60 * 24 * 7): string {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: user.sub,
      email: user.email,
      name: user.name,
      role: user.role,
      iat: now,
      exp: now + ttlSeconds,
    })
  );

  const signingInput = `${header}.${payload}`;
  const sig = crypto
    .createHmac("sha256", getJwtSecret())
    .update(signingInput)
    .digest();

  return `${signingInput}.${base64UrlEncode(sig)}`;
}

/**
 * Verifies an HS256 JWT token cleanly using constant-time comparison.
 */
export function verifyAdminJwt(token: string): AdminSessionUser | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [headerB64, payloadB64, sigB64] = parts;
    const signingInput = `${headerB64}.${payloadB64}`;
    const expectedSig = crypto
      .createHmac("sha256", getJwtSecret())
      .update(signingInput)
      .digest();
    const actualSig = base64UrlDecode(sigB64);

    if (expectedSig.length !== actualSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, actualSig)) return null;

    const payload = JSON.parse(base64UrlDecode(payloadB64).toString("utf-8")) as {
      sub?: string;
      email?: string;
      name?: string;
      role?: string;
      exp?: number;
    };

    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp <= now || !payload.email || !payload.sub) {
      return null;
    }

    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name || "Super Admin",
      role: payload.role || "Admin",
    };
  } catch {
    return null;
  }
}

/**
 * Authenticates admin credentials against MongoDB (auto-seeding the demo admin on first run).
 */
export async function authenticateAdminCredentials(
  rawEmail: string,
  rawPassword: string
): Promise<AdminSessionUser | null> {
  const email = rawEmail.trim().toLowerCase();
  const password = rawPassword;
  if (!email || !password) return null;

  const demo = getDemoAdminConfig();

  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const count = await AdminUserModel.countDocuments();
      if (count === 0) {
        const salt = crypto.randomBytes(16).toString("hex");
        await AdminUserModel.create({
          email: demo.email,
          name: demo.name,
          role: demo.role,
          passwordSalt: salt,
          passwordHash: hashPassword(demo.password, salt),
        });
      } else if (!(await AdminUserModel.exists({ email: demo.email }))) {
        const legacy = await AdminUserModel.findOne({ email: "admin@wajiahmotors.com" });
        const salt = crypto.randomBytes(16).toString("hex");
        if (legacy) {
          legacy.email = demo.email;
          legacy.passwordSalt = salt;
          legacy.passwordHash = hashPassword(demo.password, salt);
          await legacy.save();
        } else {
          await AdminUserModel.create({
            email: demo.email,
            name: demo.name,
            role: demo.role,
            passwordSalt: salt,
            passwordHash: hashPassword(demo.password, salt),
          });
        }
      }

      const found = await AdminUserModel.findOne({ email }).lean();
      if (!found) return null;
      if (!verifyPassword(password, found.passwordSalt, found.passwordHash)) {
        return null;
      }

      return {
        sub: String(found._id),
        email: found.email,
        name: found.name,
        role: found.role,
      };
    } catch (err) {
      console.error("MongoDB admin auth error:", err);
      return null;
    }
  }

  if (email === demo.email && password === demo.password) {
    return {
      sub: "demo-admin",
      email: demo.email,
      name: demo.name,
      role: demo.role,
    };
  }

  return null;
}

/**
 * Reads and verifies the current Admin JWT session from HTTP-only cookies.
 */
export async function getServerAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminJwt(token);
}
