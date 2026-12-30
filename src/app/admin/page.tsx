"use client";

import { useState } from "react";
import { CheckCircle2, Lock, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatInrPrice } from "@/lib/utils";

interface Submission {
  id: string;
  listed_by: string;
  intent: string;
  property_type: string;
  locality_slug: string;
  address_landmark: string;
  price_inr: number;
  area_value: number;
  area_unit: string;
  bhk: number | null;
  ownership: string;
  bda_approved: boolean;
  rera_id: string | null;
  title: string;
  description: string;
  photo_urls: string[];
  contact_name: string;
  contact_phone: string;
  review_status: string;
  created_at: string;
}

export default function AdminDashboardPage() {
  const [adminKey, setAdminKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState<"all" | "pending_verification" | "approved" | "rejected">("pending_verification");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  async function loadSubmissions(keyToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/submissions", {
        headers: { "x-admin-key": keyToUse },
      });
      if (res.status === 401) {
        setUnlocked(false);
        setError("Invalid admin passcode.");
        return;
      }
      const data = await res.json();
      setUnlocked(true);
      setConfigured(Boolean(data.configured));
      setSubmissions(data.submissions || []);
    } catch {
      setError("Failed to connect to admin API.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(id: string, action: "approve" | "reject") {
    setActionId(id);
    setError(null);
    try {
      const res = await fetch("/api/admin/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ id, action }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Action failed");
        return;
      }
      await loadSubmissions(adminKey);
    } catch {
      setError("Could not update submission.");
    } finally {
      setActionId(null);
    }
  }

  const visible =
    filter === "all"
      ? submissions
      : submissions.filter((s) => s.review_status === filter);

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <Card className="p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <Lock className="h-4 w-4 text-[#141610]" />
            BareillyHomes Admin
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#141610]">
            Property Approval Queue
          </h1>
          <p className="mt-1 text-xs text-stone-600">
            Enter your <code className="font-mono">ADMIN_ACCESS_KEY</code>{" "}
            (default: <code className="font-mono">bareilly-admin-2026</code>) to
            review and approve submitted listings.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadSubmissions(adminKey);
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="password"
              required
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter admin key..."
              className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-4 text-sm text-[#141610] focus:border-[#141610] focus:outline-none"
            />
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? "Checking..." : "Unlock Approval Queue"}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600">
            <ShieldCheck className="h-4 w-4 text-[#141610]" />
            Admin Verification Desk
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#141610]">
            Submitted Properties ({submissions.length})
          </h1>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => loadSubmissions(adminKey)}
          disabled={loading}
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {!configured && (
        <Card className="mt-6 border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <strong>Supabase Service Key Not Configured:</strong> Add{" "}
          <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
          <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> to{" "}
          <code className="font-mono">.env.local</code> and run{" "}
          <code className="font-mono">supabase/schema.sql</code> to see and
          approve live user submissions here.
        </Card>
      )}

      {/* Status Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "pending_verification", label: "Pending Review" },
          { id: "approved", label: "Approved & Live" },
          { id: "rejected", label: "Rejected" },
          { id: "all", label: "All" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setFilter(
                tab.id as "all" | "pending_verification" | "approved" | "rejected"
              )
            }
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filter === tab.id
                ? "bg-[#181a14] text-white"
                : "border border-stone-200 bg-white text-stone-700 hover:border-[#141610]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 text-xs font-semibold text-red-600">{error}</p>}

      <div className="mt-6 space-y-4">
        {visible.length === 0 ? (
          <Card className="p-8 text-center text-sm text-stone-600">
            No submissions in this status.
          </Card>
        ) : (
          visible.map((sub) => (
            <Card key={sub.id} className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[#d9f25c] px-2.5 py-0.5 font-bold text-[#141610]">
                      {sub.listed_by} • {sub.intent.toUpperCase()}
                    </span>
                    <span className="rounded-full bg-[#f2f1ea] px-2.5 py-0.5 font-semibold text-stone-700">
                      {sub.review_status}
                    </span>
                    {sub.bda_approved && (
                      <span className="rounded-full bg-stone-900 px-2.5 py-0.5 font-semibold text-white">
                        BDA Approved
                      </span>
                    )}
                    {sub.rera_id && (
                      <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[11px]">
                        RERA: {sub.rera_id}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 text-xl font-bold text-[#141610]">
                    {sub.title}
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    {sub.locality_slug} • {sub.address_landmark} •{" "}
                    <strong>{formatInrPrice(Number(sub.price_inr))}</strong> •{" "}
                    {sub.area_value} {sub.area_unit} • {sub.ownership}
                  </p>
                  <p className="mt-2 text-xs text-stone-700">{sub.description}</p>
                  <p className="mt-3 text-xs font-semibold text-[#141610]">
                    Contact: {sub.contact_name} ({sub.contact_phone})
                  </p>

                  {Array.isArray(sub.photo_urls) && sub.photo_urls.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {sub.photo_urls.map((url, idx) => (
                        <img
                          key={url}
                          src={url}
                          alt={`Submission photo ${idx + 1}`}
                          className="h-16 w-24 rounded-lg border border-stone-200 object-cover"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {sub.review_status === "pending_verification" && (
                  <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:shrink-0">
                    <Button
                      type="button"
                      variant="primary"
                      disabled={actionId === sub.id}
                      onClick={() => handleAction(sub.id, "approve")}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Approve &amp; Publish
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={actionId === sub.id}
                      onClick={() => handleAction(sub.id, "reject")}
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
