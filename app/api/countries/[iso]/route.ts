import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { countries } from "@/db/schema";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ iso: string }> }
) {
  const { iso } = await params;

  const country = db.query.countries
    .findFirst({
      where: eq(countries.isoCode, iso.toUpperCase()),
      with: { assets: true },
    })
    .sync();

  if (!country) {
    return NextResponse.json(
      { error: "Negara tidak ditemukan" },
      { status: 404 }
    );
  }

  return NextResponse.json(country);
}
