import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BDA_SCHEMES } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "BDA Schemes Bareilly 2026 – Greater Bareilly & Ramganga Nagar Directory",
  description:
    "Independent directory & tracker for Bareilly Development Authority (BDA) residential and commercial schemes: Greater Bareilly, Ramganga Nagar, rates, and allotment tips.",
  alternates: { canonical: "/bda-schemes/" },
};

export default function BdaSchemesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "BDA Schemes", path: "/bda-schemes/" },
        ])}
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <article className="space-y-6">
          <header>
            <p className="text-xs font-semibold text-teal-700">
              Last updated: December 2026 • Independent BDA Directory &amp; Tracker
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              BDA Schemes in Bareilly: Greater Bareilly &amp; Ramganga Nagar
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Bareilly Development Authority (BDA) schemes provide planned
              sectors, wide roads, and clear allotment titles. Browse active
              and resale BDA schemes, indicative rates, and verification tips
              below.
            </p>
          </header>

          {/* Directory Cards */}
          <div className="space-y-4">
            {BDA_SCHEMES.map((scheme) => (
              <Card key={scheme.slug} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="bda">{scheme.authority}</Badge>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                    {scheme.status}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  {scheme.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Location: {scheme.location} • {scheme.propertyTypes}
                </p>
                <p className="mt-2 text-sm font-semibold tabular-nums text-teal-800">
                  Indicative Rate: {scheme.indicativeRate}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {scheme.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Independent Advisory Disclaimer */}
          <Card className="border-amber-200 bg-amber-50/50 p-5 text-xs leading-relaxed text-amber-950">
            <p className="flex items-center gap-1.5 font-bold">
              <ShieldAlert className="h-4 w-4 text-amber-700" />
              Independent Information Disclaimer
            </p>
            <p className="mt-1">
              BareillyHomes is an independent Bareilly property research
              platform and is not an official portal of the Bareilly Development
              Authority (BDA). Always confirm official brochure dates,
              e-auction notices, and allotment letters on official BDA channels
              before making payments.
            </p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Explore Related Bareilly Resources
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/bareilly/pilibhit-bypass-road/"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:border-teal-600"
              >
                Pilibhit Bypass Road
              </Link>
              <Link
                href="/bareilly/bisalpur-road/"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:border-teal-600"
              >
                Bisalpur Road
              </Link>
              <Link
                href="/circle-rates-bareilly/"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:border-teal-600"
              >
                Bareilly Circle Rates
              </Link>
              <Link
                href="/news/"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:border-teal-600"
              >
                Bareilly Real Estate News
              </Link>
            </div>
          </Card>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Get BDA Scheme &amp; Resale Alerts
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Receive updates on Greater Bareilly, Ramganga Nagar lotteries, or
              verified BDA-approved resale plots.
            </p>
            <div className="mt-4">
              <LeadForm defaultIntent="plots" />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
