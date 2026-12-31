import { db } from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const deleted = await db.orm.public.Url.where({ id }).deleteFirst();

  return NextResponse.json({ deleted });
}
