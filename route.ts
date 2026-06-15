import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { ad_id } = await req.json();
  if (!ad_id) return NextResponse.json({ ok: false });

  await supabaseAdmin.from("ads").update({ clicks: supabaseAdmin.rpc("increment") }).eq("id", ad_id);
  await supabaseAdmin.from("ad_clicks").insert({ ad_id });

  // Simple increment
  const { data } = await supabaseAdmin.from("ads").select("clicks").eq("id", ad_id).single();
  if (data) {
    await supabaseAdmin.from("ads").update({ clicks: (data.clicks || 0) + 1 }).eq("id", ad_id);
  }

  return NextResponse.json({ ok: true });
}
