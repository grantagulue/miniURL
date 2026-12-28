import { db } from "@/src/prisma/db";
import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { url } = await request.json();

  const shortenedUrl = await db.orm.public.Url.create({
    originalUrl: url,
    shortCode: randomBytes(6).toString("base64url")
  })

  return NextResponse.json({ shortCode: shortenedUrl.shortCode})
}
