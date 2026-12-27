import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noStore = { "Cache-Control": "no-store, max-age=0" };
const slugOk = (s: unknown): s is string =>
  typeof s === "string" && /^[a-z0-9-]{1,120}$/.test(s);

// GET ?slug=... : approved reviews for one recipe, newest first.
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slugOk(slug)) {
    return NextResponse.json({ reviews: [] }, { headers: noStore });
  }
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("recipe_reviews")
      .select("id,name,stars,comment,created_at")
      .eq("recipe_slug", slug)
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    return NextResponse.json({ reviews: data ?? [] }, { headers: noStore });
  } catch {
    return NextResponse.json({ reviews: [] }, { headers: noStore });
  }
}

// POST {slug,name,stars,comment} : saved unapproved; shows after approval.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { slug, name, stars, comment } = body ?? {};
    if (
      !slugOk(slug) ||
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 60 ||
      typeof comment !== "string" ||
      !comment.trim() ||
      comment.length > 1000 ||
      !Number.isInteger(stars) ||
      stars < 1 ||
      stars > 5
    ) {
      return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
    }
    const supabase = createClient();
    const { error } = await supabase.from("recipe_reviews").insert({
      recipe_slug: slug,
      name: name.trim(),
      stars,
      comment: comment.trim(),
      approved: false,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true }, { headers: noStore });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500, headers: noStore });
  }
}
