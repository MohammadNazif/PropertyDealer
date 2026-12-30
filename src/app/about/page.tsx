import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About BareillyHomes – Methodology, Data Sources & Trust",
  description:
    "Learn how BareillyHomes researches Bareilly locality prices, verifies UP RERA & BDA details, and keeps data accurate.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        About BareillyHomes &amp; Our Data Methodology
      </h1>
      <p className="text-base leading-relaxed text-slate-700">
        BareillyHomes is built with one goal: to be Bareilly’s most reliable,
        transparent, and hyperlocal real estate discovery platform — not a
        cluttered national aggregator.
      </p>

      <Card className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
        <h2 className="text-xl font-bold text-slate-900">
          How We Source &amp; Verify Information
        </h2>
        <p>
          <strong>Locality Price Ranges:</strong> Compiled from observable
          asking prices across Bareilly, local broker/owner checks, and updated
          quarterly with visible timestamps.
        </p>
        <p>
          <strong>UP RERA &amp; BDA Transparency:</strong> Applicable new
          projects display UP RERA registration details, and we clearly separate
          BDA-approved colonies from general freehold resale properties.
        </p>
        <p>
          <strong>Corrections Protocol:</strong> Spot an outdated price or
          inaccurate listing? Contact us and we review and update within 24–48
          hours.
        </p>
      </Card>
    </div>
  );
}
