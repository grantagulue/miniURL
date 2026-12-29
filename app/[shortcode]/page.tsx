import { db } from "@/src/prisma/db";
import { redirect } from "next/navigation";

interface RedirectPageProps {
  params: { shortcode: string };
}

export default async function RedirectPage({ params }: RedirectPageProps) {
  const { shortcode } = params;

  const url = await db.orm.public.Url.where({ shortCode: shortcode }).first();

  if (!url) {
    return <div>404 - URL not found</div>;
  }

  redirect(url.originalUrl);
}
