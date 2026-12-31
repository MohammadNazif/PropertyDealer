import type { Metadata } from "next";
import { BdaSchemesClient } from "@/components/BdaSchemesClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "BDA Schemes Bareilly 2026 – Greater Bareilly & Ramganga Nagar Directory",
  description:
    "Independent directory & tracker for Bareilly Development Authority (BDA) residential and commercial schemes: Greater Bareilly, Ramganga Nagar, rates, and allotment tips.",
  alternates: { canonical: "/bda-schemes/" },
};

export default function BdaSchemesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "BDA Schemes", path: "/bda-schemes/" },
        ])}
      />
      <BdaSchemesClient />
    </div>
  );
}
