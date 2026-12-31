import type { Metadata } from "next";
import { GuidesClient } from "@/components/GuidesClient";

export const metadata: Metadata = {
  title: "Bareilly Property Guides – Buying, RERA, Circle Rates & Localities",
  description:
    "Educational real estate guides for Bareilly homebuyers: UP RERA checks, circle rates, BDA plots, and locality comparisons.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesPage() {
  return <GuidesClient />;
}
