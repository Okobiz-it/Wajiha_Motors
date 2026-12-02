import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/dbStore";
import { slugify } from "@/lib/slug";
import type { AdminDatabase } from "@/types/admin";

function findDuplicateSlug(items: ReadonlyArray<{ slug?: string; id: string }>, label: string): string | null {
  const seen = new Set<string>();
  for (const item of items) {
    const s = slugify(item.slug || item.id);
    if (!s) return `${label} has an empty URL slug.`;
    if (seen.has(s)) return `Duplicate ${label} URL slug "${s}" detected.`;
    seen.add(s);
  }
  return null;
}

export async function GET() {
  try {
    const session = await getServerAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const db = await readDatabase();
    return NextResponse.json(db);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = (await req.json()) as AdminDatabase;

    const dupError =
      findDuplicateSlug(body.cars || [], "Vehicle") ||
      findDuplicateSlug(body.parts || [], "Car Part") ||
      findDuplicateSlug(body.accessories || [], "Car Accessory") ||
      findDuplicateSlug(body.services || [], "Auto Service");
    if (dupError) {
      return NextResponse.json({ error: dupError }, { status: 400 });
    }

    await writeDatabase(body);
    const saved = await readDatabase();
    return NextResponse.json({ ok: true, db: saved });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
