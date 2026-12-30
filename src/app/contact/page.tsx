import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Card } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & List Your Property in Bareilly",
  description:
    "Contact BareillyHomes for property inquiries, site visits, or to list your flat, house, or plot in Bareilly.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        Contact &amp; List Your Property in Bareilly
      </h1>
      <p className="mt-2 text-base text-slate-600">
        Reach our Bareilly team for verified property shortlists, site visits,
        or listing your property.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-lg font-bold text-slate-900">Send an Inquiry</h2>
          <div className="mt-4">
            <LeadForm />
          </div>
        </Card>

        <Card className="space-y-4 p-6 text-sm text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">
            Bareilly Office &amp; Support
          </h2>
          <p>
            <strong>Address:</strong> {SITE_CONFIG.address}
          </p>
          <p>
            <strong>Phone:</strong> {SITE_CONFIG.phoneDisplay}
          </p>
          <p>
            <strong>Email:</strong> {SITE_CONFIG.email}
          </p>
          <p className="text-xs text-slate-500">
            We respect your privacy under India’s DPDP Act. Your contact details
            are never sold to unrelated third-party telemarketers.
          </p>
        </Card>
      </div>
    </div>
  );
}
