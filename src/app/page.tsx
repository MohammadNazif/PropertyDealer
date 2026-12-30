import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { SearchBar } from "@/components/SearchBar";
import { WhoWeAreCards } from "@/components/WhoWeAreCards";
import { Card } from "@/components/ui/card";
import { PRIORITY_LOCALITIES, getListings } from "@/data/bareilly";
import { BAREILLY_BLOG_POSTS, BAREILLY_NEWS_ITEMS } from "@/data/editorial";

const DIFFERENCE_ITEMS = [
  {
    title: "UP RERA Verification",
    desc: "Clear display of RERA registration numbers for applicable Bareilly townships and apartments.",
  },
  {
    title: "BDA Scheme Tracking",
    desc: "Dedicated tracker for Greater Bareilly, Ramganga Nagar, and BDA plot e-auctions.",
  },
  {
    title: "Circle Rate Clarity",
    desc: "Up-to-date Bareilly circle rate & UP stamp duty context so you know true registry costs.",
  },
  {
    title: "Honest Locality Pros & Cons",
    desc: "Real street-level insights across Civil Lines, Rajendra Nagar, and Pilibhit Bypass.",
  },
  {
    title: "Verified Owner & Agent Leads",
    desc: "Direct callback & WhatsApp inquiry routing with DPDP-compliant privacy.",
  },
  {
    title: "Mobile-First Speed",
    desc: "Engineered for green Core Web Vitals on Indian 4G networks with zero layout shift.",
  },
];

const LOCALITY_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
];

export default async function HomePage() {
  const listings = await getListings();
  const featured = listings.slice(0, 3);

  return (
    <div className="bg-[#faf9f5] text-[#141610]">
      {/* 1. Split Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Left: High-Res Real Estate Photography */}
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-200">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              width={1200}
              height={900}
              alt="Modern residential property in Bareilly, Uttar Pradesh"
              fetchPriority="high"
              decoding="sync"
              className="h-[240px] w-full object-cover sm:h-[360px] lg:h-[520px]"
            />
          </div>

          {/* Right: Warm Cream Editorial Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-[#f2f1ea] p-6 sm:p-10 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-700">
                <ShieldCheck className="h-3.5 w-3.5 text-[#141610]" />
                Bareilly, Uttar Pradesh
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-[#141610] sm:mt-5 sm:text-5xl lg:text-[54px]">
                A new standard of Bareilly real estate
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-600 sm:text-base">
                Hyperlocal property search, verified BDA &amp; UP RERA project
                insights, and transparent circle-rate guidance across Bareilly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/properties/"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#141610] shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-stone-50 hover:shadow-md active:translate-y-0"
                >
                  Explore Properties
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610] transition-transform duration-200 ease-out group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
                  </span>
                </Link>
                <Link
                  href="/bareilly/"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-[#141610] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-xs active:translate-y-0"
                >
                  Locality Guides
                </Link>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300/70 pt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d9f25c] text-2xl font-extrabold tabular-nums text-[#141610]">
                  10+
                </span>
                <span className="text-xs font-medium leading-snug text-stone-700">
                  priority Bareilly
                  <br />
                  localities mapped
                </span>
              </div>

              <Link
                href="/bda-schemes/"
                className="group inline-flex items-center gap-2 rounded-full bg-[#181a14] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-sm active:translate-y-0"
              >
                <Building2 className="h-4 w-4 text-[#d9f25c] transition-transform duration-200 group-hover:scale-110" />
                <span>BDA Schemes Tracker</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <SearchBar />
        </div>
      </section>

      {/* 2. "Who We Are" — 3 Notched Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <span className="rounded-full border border-stone-300 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
            Who We Are
          </span>
          <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#141610] sm:text-4xl">
            Built for Bareilly’s landmark residential &amp; plot corridors
          </h2>
        </div>

        <WhoWeAreCards />
      </section>

      {/* 3. Pill Highlights Strip with Mini Property Thumbnails */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            "UP RERA Verified",
            "BDA Greater Bareilly",
            "Freehold Registry",
            "Bareilly Airport Belt",
            "Transparent Circle Rates",
          ].map((pill, idx) => (
            <span
              key={pill}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1.5 pl-1.5 pr-4 text-xs font-semibold text-stone-800 shadow-2xs"
            >
              <img
                src={LOCALITY_IMAGES[idx % LOCALITY_IMAGES.length]}
                width={36}
                height={28}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-7 w-9 rounded-full object-cover"
              />
              {pill}
            </span>
          ))}
        </div>
      </section>

      {/* 4. Dark Atmospheric Stats Band */}
      <section className="relative mt-10 overflow-hidden bg-[#141610] px-4 py-16 text-white sm:px-6 lg:px-8">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=75"
          width={1400}
          height={600}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-l border-white/20 pl-5">
            <p className="text-4xl font-extrabold tabular-nums text-[#d9f25c]">
              10+
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Bareilly priority localities with full price &amp; amenity guides
            </p>
          </div>
          <div className="border-l border-white/20 pl-5">
            <p className="text-4xl font-extrabold tabular-nums text-white">
              ₹28L+
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Starting 2 BHK options across Dohra Rd, Izatnagar &amp; Rajendra Nagar
            </p>
          </div>
          <div className="border-l border-white/20 pl-5">
            <p className="text-4xl font-extrabold tabular-nums text-[#d9f25c]">
              ₹32.5k
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Indicative BDA Greater Bareilly base rate per sq meter
            </p>
          </div>
          <div className="border-l border-white/20 pl-5">
            <p className="text-4xl font-extrabold tabular-nums text-white">
              100%
            </p>
            <p className="mt-1 text-xs text-stone-300">
              Focus on Bareilly, UP RERA awareness &amp; clear title checks
            </p>
          </div>
        </div>
      </section>

      {/* 5. "What makes us different" 2x3 Trust Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[340px_1fr]">
          <div>
            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80"
                width={700}
                height={500}
                alt="Bareilly homebuyers reviewing property documents"
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover"
              />
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#141610]">
              What makes us different
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              National portals list properties—we verify Bareilly context,
              circle rates, and BDA approvals.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {DIFFERENCE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-stone-200 bg-white p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-base font-bold text-[#141610]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark Locality Photo Cards ("Discover Bareilly living at every budget") */}
      <section className="bg-[#141610] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#d9f25c]">
                Explore Bareilly
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight">
                Discover Bareilly living at every budget
              </h2>
            </div>
            <Link
              href="/bareilly/"
              className="group inline-flex items-center gap-2 rounded-full bg-[#d9f25c] px-5 py-2.5 text-xs font-bold text-[#141610] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#cde944] hover:shadow-sm active:translate-y-0"
            >
              View All 10 Localities
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {PRIORITY_LOCALITIES.slice(0, 5).map((loc, idx) => (
              <Link
                key={loc.slug}
                href={`/bareilly/${loc.slug}/`}
                className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-5 transition hover:-translate-y-1 hover:border-[#d9f25c]/70"
              >
                <img
                  src={LOCALITY_IMAGES[idx % LOCALITY_IMAGES.length]}
                  width={500}
                  height={650}
                  alt={`${loc.name}, Bareilly real estate`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10">
                  <MapPin className="h-4 w-4 text-[#d9f25c]" />
                  <h3 className="mt-2 text-lg font-bold text-white group-hover:text-[#d9f25c]">
                    {loc.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-300">
                    {loc.tagline}
                  </p>
                  <p className="mt-3 border-t border-white/15 pt-2 text-xs font-semibold tabular-nums text-white">
                    {loc.pricePerSqft}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Bareilly Properties */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#141610] sm:text-3xl">
            Featured Bareilly Properties
          </h2>
          <Link
            href="/properties/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141610] hover:underline"
          >
            View all properties <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* 7.5 Premium Property Verification Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#181a14] p-7 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f25c] px-3.5 py-1 text-xs font-bold text-[#141610]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Premium Legal Due Diligence • 48-Hour PDF Report
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
                Found a Bareilly property elsewhere? Verify its papers before
                paying a token.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-300">
                Our qualified local property lawyers &amp; researchers check{" "}
                <strong className="text-white">
                  Title Chain, Khatauni, Encumbrance, BDA Approval, Court Cases
                  &amp; UP RERA
                </strong>{" "}
                and deliver a written PDF report within 48 hours.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/services/property-verification-bareilly/"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d9f25c] px-6 py-2.5 text-sm font-bold text-[#141610] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#cde944]"
                >
                  Verify a Property (From ₹5,000)
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
                </Link>
                <span className="text-xs text-stone-400">
                  Free initial consultation before booking
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { label: "Residential Flat / Plot", price: "₹5,000" },
                { label: "Commercial Property", price: "₹7,000" },
                { label: "Premium Legal Audit", price: "₹10,000" },
                { label: "Report Turnaround", price: "48 Hours" },
              ].map((box) => (
                <div
                  key={box.label}
                  className="rounded-2xl border border-white/15 bg-white/[0.05] p-4"
                >
                  <p className="text-stone-400">{box.label}</p>
                  <p className="mt-1 text-xl font-extrabold tabular-nums text-[#d9f25c]">
                    {box.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Discover News & Trends (Blog + News) */}
      <section className="border-t border-stone-200 bg-[#f2f1ea] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#141610] sm:text-3xl">
              Discover Bareilly news &amp; guides
            </h2>
            <div className="flex gap-4 text-sm font-semibold">
              <Link href="/news/" className="hover:underline">
                All News →
              </Link>
              <Link href="/blog/" className="hover:underline">
                All Guides →
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {BAREILLY_NEWS_ITEMS.slice(0, 2).map((news) => (
              <Card key={news.id} className="flex flex-col justify-between p-5">
                <div>
                  <span className="rounded-full bg-[#d9f25c] px-3 py-0.5 text-xs font-semibold text-[#141610]">
                    {news.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#141610]">
                    <Link href={`/news/${news.slug}/`} className="hover:underline">
                      {news.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs text-stone-600">
                    {news.summary}
                  </p>
                </div>
                <Link
                  href={`/news/${news.slug}/`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#141610] hover:underline"
                >
                  Read update <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}

            {BAREILLY_BLOG_POSTS.slice(0, 1).map((post) => (
              <Card key={post.slug} className="flex flex-col justify-between p-5">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#181a14] px-3 py-0.5 text-xs font-semibold text-white">
                    <FileCheck2 className="h-3 w-3 text-[#d9f25c]" />
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#141610]">
                    <Link href={`/blog/${post.slug}/`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs text-stone-600">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#141610] hover:underline"
                >
                  Read guide <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Bottom CTA Banner */}
      <section className="bg-[#181a14] px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your Bareilly home awaits
          </h2>
          <p className="mt-3 text-sm text-stone-300">
            Looking to buy, rent, or list a verified property in Bareilly? Connect
            with our local research desk for a transparent shortlist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/post-property/"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d9f25c] px-6 py-2.5 text-sm font-bold text-[#141610] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#cde944] hover:shadow-md active:translate-y-0"
            >
              List Your Property Free
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
            </Link>
            <Link
              href="/properties/"
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
