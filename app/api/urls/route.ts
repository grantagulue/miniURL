import { db } from "@/src/prisma/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const urls = await db.orm.public.Url.orderBy((u) => u.createdAt.desc())
      .limit(5)
      .all();

    return NextResponse.json(urls);
  } catch (error) {
    console.error("Error fetching URLs", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
