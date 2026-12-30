import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use & UP RERA Disclaimer",
  description: "Terms of use, data accuracy notes, and UP RERA disclaimers for BareillyHomes.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Terms of Use &amp; UP RERA Disclaimer
      </h1>
      <p>Last updated: December 2026</p>
      <p>
        All property prices, circle rates, BDA scheme summaries, and locality
        guides on BareillyHomes are provided for informational purposes only and
        do not constitute legal, tax, or investment advice.
      </p>
      <p>
        Buyers are advised to independently verify UP RERA registration
        details (up-rera.in), BDA sanction plans, and original title/freehold
        documents before entering into any financial transaction.
      </p>
    </div>
  );
}
