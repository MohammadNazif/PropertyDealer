import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Card } from "@/components/ui/card";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Property Verification Service in Bareilly – Title, Khatauni, BDA & RERA Check",
  description:
    "Get independent Bareilly property document verification before paying a seller. Title chain, Khatauni, encumbrance, BDA approval, court cases & UP RERA PDF report in 48 hours.",
  alternates: { canonical: "/services/property-verification-bareilly/" },
};

const VERIFICATION_CHECKS = [
  {
    check: "Title Chain",
    means: "Previous ownership history and registered sale deeds at Bareilly Sub-Registrar",
  },
  {
    check: "Khatauni & Mutation",
    means: "Revenue land ownership records (Bhulekh UP) and Dakhil-Kharij status at Bareilly Tehsil",
  },
  {
    check: "Encumbrance Check",
    means: "Registered bank loans, mortgages, liens, or third-party claims against the property",
  },
  {
    check: "BDA / Awas Vikas Approval",
    means: "Bareilly Development Authority layout sanction, building plan & Section 143 status",
  },
  {
    check: "Court Cases & Disputes",
    means: "Screening of relevant civil/revenue property litigation records",
  },
  {
    check: "UP RERA Compliance",
    means: "Project registration, promoter status & sanction verification on up-rera.in (where applicable)",
  },
];

const PRICING_TIERS = [
  {
    name: "Residential Plot / Flat",
    price: "₹5,000",
    turnaround: "Written PDF report in ~48 hours",
    featured: false,
    features: [
      "Title chain & sale deed review",
      "Khatauni / Bhulekh & mutation check",
      "Encumbrance / bank loan check",
      "BDA approval & UP RERA check",
      "Written PDF verification summary",
    ],
  },
  {
    name: "Commercial Property",
    price: "₹7,000",
    turnaround: "Written PDF report in ~48–72 hours",
    featured: true,
    features: [
      "Everything in Residential Verification",
      "Commercial land-use & BDA sanction check",
      "Lease / tenancy & encumbrance screening",
      "Court dispute & notice check",
      "1-on-1 consultation before registry",
    ],
  },
  {
    name: "Premium Verification",
    price: "₹10,000",
    turnaround: "Priority deep-dive + lawyer review",
    featured: false,
    features: [
      "Multi-generation / complex title chains",
      "Sub-Registrar & Tehsil physical record check",
      "Detailed court litigation screening",
      "Stamp duty & registry cost audit",
      "Dedicated lawyer consultation call",
    ],
  },
];

const FLOW_STEPS = [
  {
    step: "01",
    title: "Find Any Bareilly Property",
    desc: "Found a flat, house, or plot through BareillyHomes, a local dealer, or a direct owner.",
  },
  {
    step: "02",
    title: "Free Initial Consultation",
    desc: "Share basic details with our Bareilly desk for a quick preliminary review.",
  },
  {
    step: "03",
    title: "Book Verification",
    desc: "Confirm your package (starting ₹5,000) and share copies of available property papers.",
  },
  {
    step: "04",
    title: "Legal & Official Checks",
    desc: "Qualified local property lawyers & researchers check Tehsil, Sub-Registrar, BDA & RERA records.",
  },
  {
    step: "05",
    title: "48-Hour PDF Report",
    desc: "Receive a clear written PDF report so you can decide safely before paying the seller.",
  },
];

const FAQS = [
  {
    question: "Can I verify a Bareilly property I found through another dealer or owner?",
    answer:
      "Yes. Our verification service is completely independent—you can book a check for any residential or commercial property in Bareilly regardless of who is selling it.",
  },
  {
    question: "How long does the residential property verification report take?",
    answer:
      "Most standard residential plot and flat verification PDF reports are delivered within 48 hours of receiving complete document copies.",
  },
  {
    question: "Who performs the legal verification?",
    answer:
      "Document and title verification is conducted with qualified local property lawyers and appropriate Bareilly professionals reviewing official revenue, registration, BDA, and RERA records—not automated software alone.",
  },
];

export default function PropertyVerificationPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Bareilly Property Document & Legal Verification",
    provider: { "@type": "Organization", name: SITE_CONFIG.name },
    areaServed: { "@type": "City", name: "Bareilly" },
    offers: {
      "@type": "Offer",
      price: 5000,
      priceCurrency: "INR",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          {
            name: "Property Verification Bareilly",
            path: "/services/property-verification-bareilly/",
          },
        ])}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd data={buildFaqSchema(FAQS)} />

      {/* Hero */}
      <div className="rounded-3xl bg-[#181a14] p-7 text-white sm:p-10 lg:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f25c] px-3.5 py-1 text-xs font-bold text-[#141610]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Independent Bareilly Due Diligence
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Verify Any Bareilly Property Before You Pay a Single Rupee
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
          Buying a flat, house, or plot in Bareilly? Get an independent,
          lawyer-reviewed PDF report covering Title Chain, Khatauni,
          Encumbrance, BDA Approval, Court Cases &amp; UP RERA—most residential
          reports ready in 48 hours.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-stone-300">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#d9f25c]" /> 48-Hour Residential PDF
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Scale className="h-4 w-4 text-[#d9f25c]" /> Qualified Local Legal Review
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-[#d9f25c]" /> Works for Any Seller/Dealer
          </span>
        </div>
      </div>

      {/* What We Check Table + Booking Sidebar */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          {/* 6-Point Verification Matrix */}
          <section>
            <h2 className="text-2xl font-bold text-[#141610]">
              What Our Bareilly Verification Checks
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Comprehensive screening across Bareilly Tehsil, Sub-Registrar, BDA,
              and UP RERA records.
            </p>

            <div className="mt-4 overflow-x-auto rounded-3xl border border-stone-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-[#f2f1ea] text-xs uppercase text-stone-600">
                  <tr>
                    <th className="px-5 py-3.5">Verification</th>
                    <th className="px-5 py-3.5">What It Means</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {VERIFICATION_CHECKS.map((row) => (
                    <tr key={row.check}>
                      <td className="px-5 py-3.5 font-bold text-[#141610]">
                        {row.check}
                      </td>
                      <td className="px-5 py-3.5 text-stone-700">{row.means}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Transparent Pricing Tiers */}
          <section>
            <h2 className="text-2xl font-bold text-[#141610]">
              Transparent Verification Pricing
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Start with a free initial consultation. Confirm exact scope before
              booking.
            </p>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {PRICING_TIERS.map((tier) => (
                <Card
                  key={tier.name}
                  className={`flex flex-col justify-between p-6 ${
                    tier.featured
                      ? "border-[#141610] bg-[#181a14] text-white"
                      : "bg-white text-[#141610]"
                  }`}
                >
                  <div>
                    <h3 className="text-base font-bold">{tier.name}</h3>
                    <p
                      className={`mt-2 text-3xl font-extrabold tabular-nums ${
                        tier.featured ? "text-[#d9f25c]" : "text-[#141610]"
                      }`}
                    >
                      {tier.price}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        tier.featured ? "text-stone-300" : "text-stone-500"
                      }`}
                    >
                      {tier.turnaround}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              tier.featured ? "text-[#d9f25c]" : "text-[#141610]"
                            }`}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#book-verification"
                    className={`mt-6 inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-bold transition ${
                      tier.featured
                        ? "bg-[#d9f25c] text-[#141610] hover:bg-[#cde944]"
                        : "bg-[#f2f1ea] text-[#141610] hover:bg-[#d9f25c]"
                    }`}
                  >
                    Book {tier.price} Check <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Card>
              ))}
            </div>
          </section>

          {/* How It Works (5-Step Business Flow) */}
          <section>
            <h2 className="text-2xl font-bold text-[#141610]">
              How Our Verification Process Works
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FLOW_STEPS.map((item) => (
                <Card key={item.step} className="p-5">
                  <span className="font-mono text-xs font-bold text-stone-400">
                    {item.step}.
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#141610]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {item.desc}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          {/* Legal & Professional Disclaimer */}
          <Card className="border-stone-300 bg-[#f2f1ea] p-5 text-xs leading-relaxed text-stone-700">
            <strong className="text-[#141610]">
              Qualified Legal Review Standard:
            </strong>{" "}
            Legal document verification is conducted with qualified Bareilly
            property lawyers and local revenue/registration specialists—not
            automated software alone. Reports reflect official records available
            at the time of inspection; buyers should also complete final deed
            execution with their advocate.
          </Card>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-[#141610]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {FAQS.map((faq) => (
                <Card key={faq.question} className="p-5">
                  <h3 className="text-sm font-bold text-[#141610]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Consultation & Booking Sidebar */}
        <aside id="book-verification" className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <span className="inline-block rounded-full bg-[#d9f25c] px-3 py-0.5 text-[11px] font-bold text-[#141610]">
              Free Initial Consultation
            </span>
            <h2 className="mt-2 text-lg font-bold text-[#141610]">
              Book Property Verification
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              Share your name, mobile number, and property locality in Bareilly
              to start your 48-hour verification.
            </p>
            <div className="mt-4">
              <LeadForm />
            </div>
            <p className="mt-3 text-center text-[11px] text-stone-500">
              Also check our{" "}
              <Link
                href="/circle-rates-bareilly/"
                className="font-semibold text-[#141610] underline"
              >
                Bareilly Circle Rates
              </Link>{" "}
              before registry.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
