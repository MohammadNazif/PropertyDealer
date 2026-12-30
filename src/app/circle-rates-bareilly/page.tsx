import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Bareilly Circle Rates & Stamp Duty Guide",
  description:
    "Understand Bareilly circle rates, recent upward revisions on Pilibhit Bypass, Dohra Road, and Rajendra Nagar, plus UP stamp duty & registry charges.",
  alternates: { canonical: "/circle-rates-bareilly/" },
};

export default function CircleRatesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-xs font-semibold text-teal-700">
          Last updated: December 2026 • UP Stamp &amp; Registration Reference
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
          Circle Rates in Bareilly &amp; Registry Cost Guide
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-700">
          A circle rate (DM circle rate) is the minimum government-notified
          valuation per square meter/foot on which stamp duty and registration
          fees are calculated in Bareilly, Uttar Pradesh.
        </p>
      </header>

      <Card className="p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Key Takeaways for Bareilly Buyers
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          <li>
            <strong>Recent Revisions:</strong> Growth corridors such as{" "}
            <Link
              href="/bareilly/pilibhit-bypass-road/"
              className="font-semibold text-teal-700 hover:underline"
            >
              Pilibhit Bypass Road
            </Link>{" "}
            and{" "}
            <Link
              href="/bareilly/dohra-road/"
              className="font-semibold text-teal-700 hover:underline"
            >
              Dohra Road
            </Link>
            , along with select pockets like{" "}
            <Link
              href="/bareilly/rajendra-nagar/"
              className="font-semibold text-teal-700 hover:underline"
            >
              Rajendra Nagar
            </Link>
            , have experienced upward circle rate adjustments, increasing
            minimum registry outgo.
          </li>
          <li>
            <strong>UP Stamp Duty:</strong> Typically 7% for male buyers (with
            rebates for female buyers up to statutory limits) + 1% registration
            charge. Always confirm exact applicable slabs at{" "}
            <span className="font-mono text-xs">igrsup.gov.in</span>.
          </li>
          <li>
            <strong>Market Rate vs. Circle Rate:</strong> Stamp duty is payable
            on whichever is higher — the actual agreement value or the notified
            circle rate valuation.
          </li>
        </ul>
      </Card>
    </div>
  );
}
