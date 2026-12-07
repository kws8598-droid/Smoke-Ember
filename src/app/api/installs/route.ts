import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noStore = { "Cache-Control": "no-store, max-age=0" };

// GET: read the current install total without incrementing.
// Returns { count: null } until the app_installs table exists
// (see supabase/install-counter.sql) — the client treats null as
// "counter not set up yet" and stays silent.
export async function GET() {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("app_installs")
      .select("count")
      .eq("id", 1)
      .single();
    if (error) throw error;
    const count = typeof data?.count === "number" ? data.count : 0;
    return NextResponse.json({ count }, { headers: noStore });
  } catch {
    return NextResponse.json({ count: null }, { headers: noStore });
  }
}

// POST: count one install, return the new total.
export async function POST() {
  try {
    const supabase = createClient();
    const { data, error } = await supabase.rpc("increment_app_installs");
    if (error) throw error;
    const count = typeof data === "number" ? data : 0;
    return NextResponse.json({ count }, { headers: noStore });
  } catch {
    return NextResponse.json({ count: null }, { headers: noStore });
  }
}
