import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { SearchBar } from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { getListings } from "@/data/bareilly";

export const metadata: Metadata = {
  title: "Verified Properties in Bareilly – Buy, Rent & Plots",
  description:
    "Browse all verified flats, independent houses, rental homes, and residential plots in Bareilly with UP RERA and BDA indicators.",
  alternates: { canonical: "/properties/" },
};

async function AllPropertiesGrid({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ intent?: string; locality?: string; q?: string }>;
}) {
  const sp = await searchParamsPromise;
  const listings = await getListings({
    intent: sp.intent,
    locality: sp.locality,
    q: sp.q,
  });

  if (listings.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="font-bold text-slate-900">No matching properties found</p>
        <p className="mt-1 text-sm text-slate-600">
          Try clearing filters or explore{" "}
          <Link href="/bareilly/" className="font-semibold text-teal-700 hover:underline">
            all Bareilly localities
          </Link>
          .
        </p>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((item, idx) => (
        <ListingCard key={item.id} listing={item} isAboveFold={idx < 2} />
      ))}
    </div>
  );
}

export default function PropertiesDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; locality?: string; q?: string }>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
            <ShieldCheck className="h-4 w-4" />
            Verified Bareilly Inventory • Clear Ownership &amp; RERA Badges
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            All Properties in Bareilly
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Explore flats, independent houses, plots, and rental homes across
            Civil Lines, Rajendra Nagar, Pilibhit Bypass, and Dohra Road.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <Link
            href="/buy/"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-teal-600"
          >
            Buy Only
          </Link>
          <Link
            href="/rent/"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-teal-600"
          >
            Rent Only
          </Link>
          <Link
            href="/plots/"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-teal-600"
          >
            Plots Only
          </Link>
        </div>
      </div>

      <div className="mt-6">
        <SearchBar />
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-80 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
                />
              ))}
            </div>
          }
        >
          <AllPropertiesGrid searchParamsPromise={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
