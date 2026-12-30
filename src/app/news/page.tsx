import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { NewsListClient } from "@/components/NewsListClient";
import { Card } from "@/components/ui/card";
import { BAREILLY_NEWS_ITEMS } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bareilly Real Estate News – BDA, UP RERA, Circle Rates & Infrastructure",
  description:
    "Latest Bareilly property news: BDA Greater Bareilly & Ramganga Nagar updates, UP RERA advisories, circle rate revisions, and Bareilly Airport corridor growth.",
  alternates: { canonical: "/news/" },
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "News", path: "/news/" },
        ])}
      />

      <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
        <Newspaper className="h-4 w-4" />
        Bareilly Market &amp; Regulatory Updates
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Bareilly Real Estate News
      </h1>
      <p className="mt-2 max-w-3xl text-base text-slate-600">
        Timely updates on Bareilly Development Authority (BDA) schemes, UP RERA
        compliance, circle rates, and city infrastructure.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <NewsListClient items={BAREILLY_NEWS_ITEMS} />

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Get Bareilly BDA &amp; Market Alerts
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Receive verified updates on new BDA lotteries, circle rate
              notices, and locality opportunities.
            </p>
            <div className="mt-4">
              <LeadForm />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
