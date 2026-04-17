import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) return null;
  return createClient(url, secret);
}

// ─── POST: Create or update backup ───
export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) return NextResponse.json({ error: "Cloud backup not configured" }, { status: 503 });

    const { code, data } = await request.json();
    if (!code || !data) return NextResponse.json({ error: "Code and data are required" }, { status: 400 });

    // Check if code already exists
    const { data: existing } = await supabase
      .from("backups")
      .select("id")
      .eq("code", code.toUpperCase())
      .single();

    if (existing) {
      const { error } = await supabase
        .from("backups")
        .update({
          data: JSON.stringify(data),
          updated_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        })
        .eq("code", code.toUpperCase());
      if (error) throw error;
      return NextResponse.json({ success: true, message: "Backup updated" });
    } else {
      const { error } = await supabase
        .from("backups")
        .insert({
          code: code.toUpperCase(),
          data: JSON.stringify(data),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
      if (error) throw error;
      return NextResponse.json({ success: true, message: "Backup created" });
    }
  } catch (error) {
    console.error("Backup save error:", error);
    return NextResponse.json({ error: "Failed to save backup" }, { status: 500 });
  }
}

// ─── GET: Restore backup by code ───
export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) return NextResponse.json({ error: "Cloud backup not configured" }, { status: 503 });

    const code = request.nextUrl.searchParams.get("code");
    if (!code) return NextResponse.json({ error: "Code is required" }, { status: 400 });

    const { data, error } = await supabase
      .from("backups")
      .select("data, updated_at, expires_at")
      .eq("code", code.toUpperCase())
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Backup not found. Check your code." }, { status: 404 });
    }

    if (new Date(data.expires_at) < new Date()) {
      return NextResponse.json({ error: "This backup has expired." }, { status: 410 });
    }

    return NextResponse.json({
      success: true,
      data: JSON.parse(data.data),
      updatedAt: data.updated_at,
    });
  } catch (error) {
    console.error("Backup restore error:", error);
    return NextResponse.json({ error: "Failed to restore backup" }, { status: 500 });
  }
}
