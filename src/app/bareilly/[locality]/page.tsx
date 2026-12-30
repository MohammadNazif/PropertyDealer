import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin, X } from "lucide-react";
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
    title: `Property in ${locality.name}, Bareilly – Prices, Guide & Listings`,
    description: `${locality.name}, Bareilly real estate guide: ${locality.price2Bhk} 2 BHK, ${locality.pricePlot} plots, connectivity, schools, pros & cons.`,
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
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/bareilly/" className="hover:text-teal-700">
          Bareilly
        </Link>{" "}
        / <span className="font-medium text-slate-800">{locality.name}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Main Locality Content (10-part template) */}
        <article className="space-y-8">
          <header>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 font-semibold text-teal-800">
                <MapPin className="h-3.5 w-3.5" /> Bareilly, Uttar Pradesh
              </span>
              <span>Last updated: {locality.lastUpdated}</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Property in {locality.name}, Bareilly: Prices, Lifestyle &amp;
              Buyer Guide
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {locality.summary}
            </p>
          </header>

          {/* 2. Current Property Prices Table */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Current Property Prices in {locality.name}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Indicative asking ranges based on observable Bareilly listings and
              local market checks ({locality.lastUpdated}). Excludes stamp duty
              and registration.
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Property Type</th>
                    <th className="px-4 py-3">Indicative Price Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr>
                    <td className="px-4 py-3 font-medium">2 BHK Flat / Floor</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {locality.price2Bhk}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">3 BHK Flat / Floor</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {locality.price3Bhk}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Independent House</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {locality.priceHouse}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Residential Plot</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {locality.pricePlot}
                    </td>
                  </tr>
                  <tr className="bg-teal-50/40">
                    <td className="px-4 py-3 font-medium">Average Rate / sq ft</td>
                    <td className="px-4 py-3 font-bold text-teal-800">
                      {locality.pricePerSqft}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Connectivity & Infrastructure */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Connectivity &amp; Infrastructure
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {locality.connectivity}
            </p>
            <div className="mt-4">
              <MapFacade
                query={`${locality.name}, Bareilly, Uttar Pradesh`}
                label={`${locality.name}, Bareilly`}
              />
            </div>
          </section>

          {/* 4. Lifestyle & Amenities */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Schools, Hospitals &amp; Lifestyle Amenities
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {locality.amenities}
            </p>
          </section>

          {/* 5. Honest Pros & Cons */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Honest Pros &amp; Cons of {locality.name}
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Card className="border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="text-sm font-bold text-emerald-900">Pros</h3>
                <ul className="mt-2 space-y-2 text-sm text-emerald-950">
                  {locality.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="border-amber-200 bg-amber-50/50 p-4">
                <h3 className="text-sm font-bold text-amber-900">Cons</h3>
                <ul className="mt-2 space-y-2 text-sm text-amber-950">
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

          {/* 6 & 7. Who Should Buy & Developments */}
          <section className="grid gap-6 sm:grid-cols-2">
            <Card className="p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Who Should Buy Here?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {locality.whoShouldBuy}
              </p>
            </Card>
            <Card className="p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Recent &amp; Upcoming Developments
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {locality.developments}
              </p>
            </Card>
          </section>

          {/* 8. Matching Listings */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Available Properties in {locality.name}
              </h2>
              <Link
                href={`/buy/?locality=${locality.slug}`}
                className="text-sm font-semibold text-teal-700 hover:underline"
              >
                Explore all →
              </Link>
            </div>
            {matchingListings.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {matchingListings.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>
            ) : (
              <Card className="mt-4 p-5 text-sm text-slate-600">
                No active listings are currently displayed for {locality.name}.
                Use the inquiry form to request off-market owner &amp; verified
                agent options in {locality.name}.
              </Card>
            )}
          </section>

          {/* 9. FAQs */}
          {locality.faqs.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Frequently Asked Questions — {locality.name}
              </h2>
              <div className="mt-3 space-y-3">
                {locality.faqs.map((faq) => (
                  <Card key={faq.question} className="p-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Related Localities */}
          {related.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">
                Nearby &amp; Comparable Bareilly Localities
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/bareilly/${rel.slug}/`}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-teal-600 hover:text-teal-700"
                  >
                    {rel.name} ({rel.pricePerSqft})
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 10. Sources */}
          <footer className="rounded-xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-600">
            <strong>Data Sources &amp; Freshness:</strong> Last updated{" "}
            {locality.lastUpdated}. Compiled from observable Bareilly asking
            listings, local field checks, BDA public notices, and UP Stamp &amp;
            Registration circle rate references.
          </footer>
        </article>

        {/* Sticky Sidebar Inquiry */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Looking in {locality.name}?
            </h2>
            <p className="mt-1 text-xs text-slate-600">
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
