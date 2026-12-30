import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MapPin, ShieldCheck, X } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { ListingCard } from "@/components/ListingCard";
import { MapFacade } from "@/components/MapFacade";
import { Card } from "@/components/ui/card";
import {
  PRIORITY_LOCALITIES,
  getListings,
  getLocalities,
  getLocalityBySlug,
} from "@/data/bareilly";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export async function generateStaticParams() {
  return PRIORITY_LOCALITIES.map((loc) => ({ locality: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locality: string }>;
}): Promise<Metadata> {
  const { locality: slug } = await params;
  const locality = await getLocalityBySlug(slug);
  if (!locality) return {};

  return {
    title: `Buying in ${locality.name}, Bareilly – Prices, Block Feel & Guide`,
    description: `${locality.name}, Bareilly neighbourhood guide: ${locality.price2Bhk} 2 BHK, ${locality.pricePlot} plots, schools, planned developments, pros & cons.`,
    alternates: { canonical: `/bareilly/${locality.slug}/` },
  };
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ locality: string }>;
}) {
  const { locality: slug } = await params;
  const locality = await getLocalityBySlug(slug);
  if (!locality) notFound();

  const [allLocalities, matchingListings] = await Promise.all([
    getLocalities(),
    getListings({ locality: locality.slug }),
  ]);

  const related = allLocalities.filter((l) =>
    locality.relatedSlugs.includes(l.slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Bareilly", path: "/bareilly/" },
          { name: locality.name, path: `/bareilly/${locality.slug}/` },
        ])}
      />
      {locality.faqs.length > 0 && (
        <JsonLd data={buildFaqSchema(locality.faqs)} />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-stone-500">
        <Link href="/" className="hover:text-[#141610] hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/bareilly/" className="hover:text-[#141610] hover:underline">
          Bareilly
        </Link>{" "}
        / <span className="font-semibold text-[#141610]">{locality.name}</span>
      </nav>

      {/* Hero Header + Quick Neighbourhood Snapshot (Matheson-inspired + Spaciaz theme) */}
      <header className="mt-4 rounded-3xl border border-stone-200 bg-[#f2f1ea] p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f25c] px-3 py-1 font-bold text-[#141610]">
            <MapPin className="h-3.5 w-3.5" /> Bareilly Neighbourhood Guide
          </span>
          <span className="rounded-full bg-white px-3 py-1 font-medium text-stone-600">
            Last updated: {locality.lastUpdated}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#141610] sm:text-5xl">
          Buying in {locality.name}, Bareilly
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-700">
          {locality.summary}
        </p>

        {/* Quick Snapshot Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Avg Rate / sq ft
            </p>
            <p className="mt-1 text-lg font-extrabold tabular-nums text-[#141610]">
              {locality.pricePerSqft}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              2 BHK Indicative
            </p>
            <p className="mt-1 text-lg font-extrabold tabular-nums text-[#141610]">
              {locality.price2Bhk}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              3 BHK Indicative
            </p>
            <p className="mt-1 text-lg font-extrabold tabular-nums text-[#141610]">
              {locality.price3Bhk}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Residential Plots
            </p>
            <p className="mt-1 text-lg font-extrabold tabular-nums text-[#141610]">
              {locality.pricePlot}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Main Neighbourhood Content */}
        <article className="space-y-10">
          {/* 1. Get a feel for the block (Pros, Cons, Who Should Buy + Price Table) */}
          <section className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-[#141610]">
                Get a feel for the block
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Who {locality.name} fits best, current property price ranges, and
                honest trade-offs.
              </p>
            </div>

            <Card className="bg-[#faf9f5] p-5">
              <h3 className="text-sm font-bold text-[#141610]">
                Who Should Buy Here?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                {locality.whoShouldBuy}
              </p>
            </Card>

            <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-[#f2f1ea] text-xs uppercase text-stone-600">
                  <tr>
                    <th className="px-5 py-3.5">Property Type</th>
                    <th className="px-5 py-3.5">Indicative Price Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 tabular-nums">
                  <tr>
                    <td className="px-5 py-3.5 font-medium">2 BHK Flat / Floor</td>
                    <td className="px-5 py-3.5 font-bold text-[#141610]">
                      {locality.price2Bhk}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium">3 BHK Flat / Floor</td>
                    <td className="px-5 py-3.5 font-bold text-[#141610]">
                      {locality.price3Bhk}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium">Independent House</td>
                    <td className="px-5 py-3.5 font-bold text-[#141610]">
                      {locality.priceHouse}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium">Residential Plot</td>
                    <td className="px-5 py-3.5 font-bold text-[#141610]">
                      {locality.pricePlot}
                    </td>
                  </tr>
                  <tr className="bg-[#eefc7a]/45">
                    <td className="px-5 py-3.5 font-semibold">Average Rate / sq ft</td>
                    <td className="px-5 py-3.5 font-extrabold text-[#141610]">
                      {locality.pricePerSqft}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-emerald-200 bg-emerald-50/50 p-5">
                <h3 className="text-sm font-bold text-emerald-950">Pros</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-emerald-950">
                  {locality.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="border-amber-200 bg-amber-50/50 p-5">
                <h3 className="text-sm font-bold text-amber-950">Cons</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-amber-950">
                  {locality.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </section>

          {/* Contextual Legal Verification Strip */}
          <Card className="flex flex-wrap items-center justify-between gap-4 bg-[#181a14] p-6 text-white">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d9f25c]">
                <ShieldCheck className="h-4 w-4" />
                Independent Bareilly Legal Check • 48-Hour PDF
              </p>
              <p className="mt-1 text-sm font-semibold">
                Buying a plot or flat in {locality.name}? Verify Title, Khatauni
                &amp; BDA approval before paying.
              </p>
            </div>
            <Link
              href="/services/property-verification-bareilly/"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#d9f25c] px-4 py-2 text-xs font-bold text-[#141610] hover:bg-[#cde944]"
            >
              Book Verification (₹5,000) <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Card>

          {/* 2. Find out what is planned nearby */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#141610]">
              Find out what is planned nearby
            </h2>
            <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
              {locality.developments}
            </p>
            <p className="text-sm leading-relaxed text-stone-700">
              <strong>Connectivity:</strong> {locality.connectivity}
            </p>
            <MapFacade
              query={`${locality.name}, Bareilly, Uttar Pradesh`}
              label={`${locality.name}, Bareilly`}
            />
          </section>

          {/* 3. Picture your everyday life here */}
          <section>
            <h2 className="text-2xl font-bold text-[#141610]">
              Picture your everyday life here
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700 sm:text-base">
              {locality.amenities}
            </p>
          </section>

          {/* Matching Listings */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#141610]">
                Available Properties in {locality.name}
              </h2>
              <Link
                href={`/buy/?locality=${locality.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-[#141610] hover:underline"
              >
                Explore all <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            {matchingListings.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {matchingListings.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>
            ) : (
              <Card className="mt-4 p-5 text-sm text-stone-600">
                No active listings are currently displayed for {locality.name}.
                Use the inquiry form to request off-market owner &amp; verified
                agent options in {locality.name}.
              </Card>
            )}
          </section>

          {/* 4. Questions buyers ask */}
          {locality.faqs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-[#141610]">
                Questions buyers ask about {locality.name}
              </h2>
              <div className="mt-4 space-y-3">
                {locality.faqs.map((faq) => (
                  <Card key={faq.question} className="p-5">
                    <h3 className="text-sm font-bold text-[#141610]">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-600">{faq.answer}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Nearby & Comparable Bareilly Localities */}
          {related.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#141610]">
                Explore Nearby Bareilly Neighbourhoods
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/bareilly/${rel.slug}/`}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-[#141610] transition hover:border-[#141610] hover:bg-[#d9f25c]"
                  >
                    {rel.name} ({rel.pricePerSqft})
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Data Sources */}
          <footer className="rounded-2xl border border-stone-200 bg-[#f2f1ea] p-4 text-xs text-stone-600">
            <strong>Data Sources &amp; Freshness:</strong> Last updated{" "}
            {locality.lastUpdated}. Compiled from observable Bareilly asking
            listings, local field checks, BDA public notices, and UP Stamp &amp;
            Registration circle rate references.
          </footer>
        </article>

        {/* 5. Considering a home in [Locality]? (Sticky Sidebar Inquiry) */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <span className="inline-block rounded-full bg-[#d9f25c] px-3 py-0.5 text-[11px] font-bold text-[#141610]">
              Local Bareilly Advisory
            </span>
            <h2 className="mt-2 text-lg font-bold text-[#141610]">
              Considering a home in {locality.name}?
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              Get verified 2/3 BHK flats, houses, or plots in {locality.name}
              with clear title &amp; RERA checks.
            </p>
            <div className="mt-4">
              <LeadForm localitySlug={locality.slug} />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
