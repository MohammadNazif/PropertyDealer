import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Bareilly Property Guides – Buying, RERA, Circle Rates & Localities",
  description:
    "Educational real estate guides for Bareilly homebuyers: UP RERA checks, circle rates, BDA plots, and locality comparisons.",
  alternates: { canonical: "/guides/" },
};

const GUIDES = [
  {
    title: "Bareilly Circle Rates & UP Stamp Duty Guide",
    summary:
      "How circle rates on Pilibhit Bypass, Dohra Road, and Rajendra Nagar impact your total registration cost.",
    href: "/circle-rates-bareilly/",
    tag: "Registry & Costs",
  },
  {
    title: "BDA Schemes Tracker: Greater Bareilly & Ramganga Nagar",
    summary:
      "Track Bareilly Development Authority residential plot lotteries, rates, and sector highlights.",
    href: "/bda-schemes/",
    tag: "BDA Schemes",
  },
  {
    title: "Civil Lines vs. Rajendra Nagar vs. Pilibhit Bypass",
    summary:
      "Compare Bareilly's top 3 residential pockets by price, connectivity, lifestyle, and appreciation.",
    href: "/bareilly/",
    tag: "Locality Comparison",
  },
];

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        Bareilly Property Buying Guides
      </h1>
      <p className="mt-2 text-base text-slate-600">
        Practical, UP RERA-aware guides to help Bareilly buyers and investors
        make confident decisions.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <Card key={g.title} className="flex flex-col justify-between p-5">
            <div>
              <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                {g.tag}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                {g.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{g.summary}</p>
            </div>
            <Link
              href={g.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
            >
              Read Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
