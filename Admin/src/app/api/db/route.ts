import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/dbStore";
import type { AdminDatabase } from "@/types/admin";

export async function GET() {
  try {
    const db = await readDatabase();
    return NextResponse.json(db);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as AdminDatabase;
    await writeDatabase(body);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
