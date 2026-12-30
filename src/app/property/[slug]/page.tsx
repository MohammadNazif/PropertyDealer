import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { MapFacade } from "@/components/MapFacade";
import { PropertyImage } from "@/components/PropertyImage";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { STARTER_LISTINGS, getListingBySlug } from "@/data/bareilly";
import { buildBreadcrumbSchema, buildListingSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/utils";

export async function generateStaticParams() {
  return STARTER_LISTINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return {};

  return {
    title: `${listing.title} – ${listing.priceDisplay}`,
    description: `${listing.title} in ${listing.localityName}, Bareilly (${listing.areaSqft} sq ft, ${listing.ownership}). View details, map, and book a site visit.`,
    alternates: { canonical: `/property/${listing.slug}/` },
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:pb-12">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Bareilly", path: "/bareilly/" },
          { name: listing.localityName, path: `/bareilly/${listing.localitySlug}/` },
          { name: listing.title, path: `/property/${listing.slug}/` },
        ])}
      />
      <JsonLd data={buildListingSchema(listing)} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>{" "}
        /{" "}
        <Link
          href={`/bareilly/${listing.localitySlug}/`}
          className="hover:text-teal-700"
        >
          {listing.localityName}
        </Link>{" "}
        / <span className="font-medium text-slate-800">{listing.title}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Eager LCP Hero Image */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[4/3]">
            <PropertyImage
              publicId={listing.heroImagePublicId}
              alt={listing.title}
              width={1200}
              height={900}
              isLcp
              className="h-full w-full"
            />
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="verified">
                <ShieldCheck className="mr-1 h-3 w-3" />
                {listing.listedBy} Listing
              </Badge>
              {listing.reraId && (
                <Badge variant="rera">UP RERA: {listing.reraId}</Badge>
              )}
              {listing.bdaApproved && <Badge variant="bda">BDA Approved</Badge>}
            </div>

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {listing.title}
              </h1>
              <p className="text-2xl font-extrabold tabular-nums text-teal-800 sm:text-3xl">
                {listing.priceDisplay}
              </p>
            </div>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-teal-700" />
              <Link
                href={`/bareilly/${listing.localitySlug}/`}
                className="font-medium text-teal-700 hover:underline"
              >
                {listing.localityName}, Bareilly
              </Link>
              <span>• Verified {listing.verifiedAt}</span>
            </p>
          </div>

          {/* Key Specs */}
          <Card className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Area</p>
              <p className="font-bold tabular-nums text-slate-900">
                {listing.areaSqft.toLocaleString("en-IN")} sq ft
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Configuration</p>
              <p className="font-bold text-slate-900">
                {listing.bhk ? `${listing.bhk} BHK` : listing.propertyType.toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Facing</p>
              <p className="font-bold text-slate-900">{listing.facing}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Ownership</p>
              <p className="font-bold text-slate-900">{listing.ownership}</p>
            </div>
          </Card>

          {/* Description & Highlights */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Property Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {listing.description}
            </p>
            <ul className="mt-4 space-y-2">
              {listing.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Contextual Legal Verification Upsell */}
          <Card className="flex flex-wrap items-center justify-between gap-4 border-stone-300 bg-[#f2f1ea] p-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141610]">
                <ShieldCheck className="h-4 w-4" />
                Want 100% Legal Peace of Mind Before Paying?
              </p>
              <p className="mt-1 text-xs text-stone-600">
                Get an independent 48-hour PDF report (Title Chain, Khatauni,
                Encumbrance, BDA &amp; UP RERA) starting at ₹5,000.
              </p>
            </div>
            <Link
              href="/services/property-verification-bareilly/"
              className="inline-flex min-h-[40px] items-center rounded-full bg-[#181a14] px-4 py-2 text-xs font-bold text-[#d9f25c] transition hover:bg-stone-800"
            >
              Verify This Property →
            </Link>
          </Card>

          {/* Click-to-load Map Facade */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              Location &amp; Neighborhood Context
            </h2>
            <p className="mt-1 mb-3 text-sm text-slate-600">
              Explore {listing.localityName}, Bareilly. Read our{" "}
              <Link
                href={`/bareilly/${listing.localitySlug}/`}
                className="font-semibold text-teal-700 hover:underline"
              >
                full {listing.localityName} locality guide
              </Link>{" "}
              for price trends, schools, and connectivity.
            </p>
            <MapFacade
              query={`${listing.localityName}, Bareilly, Uttar Pradesh`}
              label={`${listing.localityName}, Bareilly`}
            />
          </section>
        </div>

        {/* Desktop Sidebar Inquiry */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Schedule a Site Visit
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Request verified documents, floor plan, and direct owner/agent
              callback.
            </p>
            <div className="mt-4">
              <LeadForm
                localitySlug={listing.localitySlug}
                listingSlug={listing.slug}
                listingTitle={listing.title}
                defaultIntent={listing.intent}
              />
            </div>
          </Card>
        </aside>
      </div>

      {/* Sticky Mobile CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-slate-200 bg-white p-3 shadow-lg lg:hidden">
        <a
          href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900"
        >
          <Phone className="h-4 w-4 text-teal-700" />
          Call Now
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            `Hi, I'm interested in ${listing.title}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-teal-700 text-sm font-semibold text-white"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
