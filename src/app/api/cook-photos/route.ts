import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noStore = { "Cache-Control": "no-store, max-age=0" };
const slugOk = (s: unknown): s is string =>
  typeof s === "string" && /^[a-z0-9-]{1,120}$/.test(s);

const BUCKET = "cook-photos";
const MAX_BYTES = 8 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// GET ?slug=... : newest 6 approved visitor photos for one recipe.
// Older approved photos stay in Supabase, they just roll off the page.
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slugOk(slug)) {
    return NextResponse.json({ photos: [] }, { headers: noStore });
  }
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("cook_photos")
      .select("id,name,photo_url,created_at")
      .eq("recipe_slug", slug)
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(6);
    if (error) throw error;
    return NextResponse.json({ photos: data ?? [] }, { headers: noStore });
  } catch {
    return NextResponse.json({ photos: [] }, { headers: noStore });
  }
}

// POST multipart {slug,name,photo} : file goes to the Supabase cook-photos
// bucket (never Vercel), row saved unapproved; shows after approval.
export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const slug = form.get("slug");
    const name = form.get("name");
    const photo = form.get("photo");
    if (
      !slugOk(slug) ||
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 60 ||
      !(photo instanceof File) ||
      photo.size === 0 ||
      photo.size > MAX_BYTES ||
      !TYPES[photo.type]
    ) {
      return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
    }

    const supabase = createClient();
    const path = `${slug}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${TYPES[photo.type]}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, photo, { contentType: photo.type, upsert: false });
    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    const { error: insertError } = await supabase.from("cook_photos").insert({
      recipe_slug: slug,
      photo_url: data.publicUrl,
      name: name.trim(),
      approved: false,
    });
    if (insertError) {
      // Best effort: don't leave an orphan file behind.
      await supabase.storage.from(BUCKET).remove([path]).catch(() => {});
      throw insertError;
    }
    return NextResponse.json({ ok: true }, { headers: noStore });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500, headers: noStore });
  }
}
