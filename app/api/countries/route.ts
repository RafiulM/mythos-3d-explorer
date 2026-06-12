import { NextResponse } from "next/server";
import { db } from "@/db";
import { countries } from "@/db/schema";

export const dynamic = "force-static";

export async function GET() {
  const rows = db.select().from(countries).all();
  return NextResponse.json(rows);
}
