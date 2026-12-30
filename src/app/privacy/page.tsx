import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and DPDP Act data handling practices for BareillyHomes.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p>Last updated: December 2026</p>
      <p>
        BareillyHomes collects your name, phone number, and property inquiry
        preferences solely when you explicitly submit a form with consent. We
        use this information to connect you with relevant Bareilly property
        specialists, owners, or verified agents.
      </p>
      <p>
        In accordance with India’s Digital Personal Data Protection (DPDP) Act,
        you may request correction or deletion of your inquiry data at any time
        by emailing hello@bareillyhomes.in.
      </p>
    </div>
  );
}
