import { Suspense } from "react";
import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { SearchBar } from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { getListings } from "@/data/bareilly";

interface FilteredListingsProps {
  intent: "buy" | "rent" | "plots";
  title: string;
  subtitle: string;
  searchParamsPromise: Promise<{ locality?: string; q?: string; bhk?: string }>;
}

async function ListingsResults({
  intent,
  searchParamsPromise,
}: {
  intent: "buy" | "rent" | "plots";
  searchParamsPromise: Promise<{ locality?: string; q?: string; bhk?: string }>;
}) {
  const sp = await searchParamsPromise;
  const listings = await getListings({
    intent,
    locality: sp.locality,
    q: sp.q,
    bhk: sp.bhk,
  });

  if (listings.length === 0) {
    return (
      <Card className="p-8 text-center">
        <h2 className="text-lg font-bold text-slate-900">
          No matching properties found
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Try clearing filters or explore all{" "}
          <Link href="/bareilly/" className="font-semibold text-teal-700 hover:underline">
            Bareilly localities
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

export function FilteredListingsPage({
  intent,
  title,
  subtitle,
  searchParamsPromise,
}: FilteredListingsProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        {title}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-600">{subtitle}</p>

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
          <ListingsResults
            intent={intent}
            searchParamsPromise={searchParamsPromise}
          />
        </Suspense>
      </div>
    </div>
  );
}
