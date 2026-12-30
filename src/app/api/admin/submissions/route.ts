import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { formatInrPrice } from "@/lib/utils";

function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || url.includes("your-project")) {
    return null;
  }
  return createClient(url, serviceKey);
}

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_ACCESS_KEY || "bareilly-admin-2026";
  const provided = req.headers.get("x-admin-key");
  return Boolean(provided && provided === expected);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({
      configured: false,
      submissions: [],
      message:
        "Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local to load live submissions.",
    });
  }

  const { data, error } = await supabase
    .from("property_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ configured: true, submissions: data ?? [] });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service role key is not configured." },
      { status: 400 }
    );
  }

  const body = (await req.json()) as {
    id?: string;
    action?: "approve" | "reject";
  };

  if (!body.id || (body.action !== "approve" && body.action !== "reject")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { data: sub, error: fetchError } = await supabase
    .from("property_submissions")
    .select("*")
    .eq("id", body.id)
    .single();

  if (fetchError || !sub) {
    return NextResponse.json(
      { error: "Submission not found" },
      { status: 404 }
    );
  }

  if (body.action === "reject") {
    const { error: updateErr } = await supabase
      .from("property_submissions")
      .update({ review_status: "rejected" })
      .eq("id", body.id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, status: "rejected" });
  }

  // Approve: publish into live `listings` table + mark submission approved
  const typeLower = String(sub.property_type || "").toLowerCase();
  const mappedType = typeLower.includes("plot")
    ? "plot"
    : typeLower.includes("house") || typeLower.includes("villa")
      ? "house"
      : typeLower.includes("commercial")
        ? "commercial"
        : "flat";

  const shortId = String(sub.id).slice(0, 6);
  const listingSlug = `${shortId}-${slugify(sub.title)}-${sub.locality_slug}`;
  const priceDisplay =
    sub.intent === "rent"
      ? `${formatInrPrice(Number(sub.price_inr))} / mo`
      : formatInrPrice(Number(sub.price_inr));

  const photoUrls: string[] = Array.isArray(sub.photo_urls)
    ? sub.photo_urls
    : [];

  const { error: insertErr } = await supabase.from("listings").insert({
    slug: listingSlug,
    title: sub.title,
    intent: sub.intent,
    property_type: mappedType,
    locality_slug: sub.locality_slug,
    locality_name: sub.locality_slug
      .split("-")
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    price_inr: sub.price_inr,
    price_display: priceDisplay,
    area_sqft: sub.area_value,
    bhk: sub.bhk,
    facing: sub.facing,
    ownership: sub.ownership,
    rera_id: sub.rera_id,
    bda_approved: sub.bda_approved,
    listed_by: sub.listed_by,
    status: "active",
    hero_image_public_id: photoUrls[0] ?? null,
    gallery_public_ids: photoUrls,
    description: sub.description,
    highlights: [sub.address_landmark, sub.possession_status, sub.ownership].filter(
      Boolean
    ),
  });

  if (insertErr) {
    return NextResponse.json({ error: insertErr.message }, { status: 500 });
  }

  await supabase
    .from("property_submissions")
    .update({ review_status: "approved" })
    .eq("id", body.id);

  return NextResponse.json({ ok: true, status: "approved", slug: listingSlug });
}
