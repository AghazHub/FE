import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug, authorSlug } = await req.json().catch(() => ({}));

  revalidatePath("/blog", "layout");

  if (slug) {
    revalidatePath(`/blog/${slug}`, "page");
  }

  if (authorSlug) {
    revalidatePath(`/authors/${authorSlug}`, "page");
  }

  return NextResponse.json({ revalidated: true });
}
