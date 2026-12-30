import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SearchBar } from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { getLocalities } from "@/data/bareilly";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Property for Sale in Bareilly – Localities, Prices & Market Overview",
  description:
    "Complete Bareilly real estate hub: compare 10+ priority localities, 2 BHK/3 BHK/plot prices, BDA Greater Bareilly schemes, and circle rates.",
  alternates: { canonical: "/bareilly/" },
};

const CITY_FAQS = [
  {
    question: "Which are the best localities to buy property in Bareilly?",
    answer:
      "Civil Lines and Rajendra Nagar are top choices for established central living, Pilibhit Bypass Road leads for modern gated societies and airport connectivity, while Dohra Road and Bisalpur Road offer value-for-money plots and duplexes.",
  },
  {
    question: "What is the average property price in Bareilly in 2026?",
    answer:
      "Indicative prices for 2 BHK flats range from ₹28–65 Lakh, 3 BHK flats from ₹44 Lakh to ₹1.35 Cr, and residential plots from ₹2,200 to ₹12,000+ per sq ft depending on the locality.",
  },
  {
    question: "What is the Greater Bareilly / Ramganga Nagar BDA scheme?",
    answer:
      "Bareilly Development Authority (BDA) develops planned residential sectors like Ramganga Nagar and Greater Bareilly with transparent allotment/lottery processes and clear title infrastructure.",
  },
];

export default async function BareillyCityHubPage() {
  const localities = await getLocalities();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Bareilly", path: "/bareilly/" },
        ])}
      />
      <JsonLd data={buildFaqSchema(CITY_FAQS)} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>{" "}
        / <span className="font-medium text-slate-800">Bareilly</span>
      </nav>

      <div className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Property for Sale in Bareilly, Uttar Pradesh
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          Bareilly is one of Uttar Pradesh’s strongest end-user-driven Tier-2
          housing markets. Explore neighborhood-by-neighborhood price bands,
          connectivity to Bareilly Airport and NH-24, BDA schemes, and verified
          properties below.
        </p>
      </div>

      <div className="mt-6">
        <SearchBar />
      </div>

      {/* All 10 Priority Localities */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Priority Bareilly Localities (Phase 1 Guides)
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {localities.map((loc) => (
            <Card
              key={loc.slug}
              className="flex flex-col justify-between p-5 transition hover:border-teal-600"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 text-lg font-bold text-slate-900">
                    <MapPin className="h-4 w-4 text-teal-700" />
                    {loc.name}
                  </h3>
                  <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-teal-800">
                    {loc.pricePerSqft}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{loc.tagline}</p>
                <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
                  <div>
                    <dt className="text-slate-500">2 BHK Flat</dt>
                    <dd className="font-semibold tabular-nums text-slate-900">
                      {loc.price2Bhk}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Plots</dt>
                    <dd className="font-semibold tabular-nums text-slate-900">
                      {loc.pricePlot}
                    </dd>
                  </div>
                </dl>
              </div>
              <Link
                href={`/bareilly/${loc.slug}/`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
              >
                Read {loc.name} Guide <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* BDA & Circle Rates Callout */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900">
            BDA Schemes &amp; Greater Bareilly Tracker
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Track Bareilly Development Authority (BDA) residential plot
            lotteries, Ramganga Nagar sectors, and Greater Bareilly infrastructure
            updates.
          </p>
          <Link
            href="/bda-schemes/"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
          >
            Open BDA Tracker <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900">
            Bareilly Circle Rates &amp; Stamp Duty
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Understand how revised circle rates on Pilibhit Bypass, Dohra Road,
            and Rajendra Nagar affect your total registration budget.
          </p>
          <Link
            href="/circle-rates-bareilly/"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
          >
            View Circle Rate Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </section>

      {/* FAQs */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Bareilly Real Estate FAQs
        </h2>
        <div className="mt-4 space-y-4">
          {CITY_FAQS.map((faq) => (
            <Card key={faq.question} className="p-5">
              <h3 className="font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
