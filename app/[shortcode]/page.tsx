export const instant = false;

import { db } from "@/src/prisma/db";
import { notFound, redirect } from "next/navigation";

interface RedirectPageProps {
  params: Promise<{ shortcode: string }>;
}

export default async function RedirectPage({ params }: RedirectPageProps) {
  const { shortcode } = await params;

  const url = await db.orm.public.Url.where({ shortCode: shortcode }).first();

  if (!url) notFound();

  const countVisit = db.raw
    .sql`UPDATE "Url" SET "visits" = "visits" + 1 WHERE "id" = ${url.id}`
    .affectedCount()
    .build();

  await db.execute(countVisit);

  redirect(url.originalUrl);
}
