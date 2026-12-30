import type { Metadata } from "next";
import { FilteredListingsPage } from "@/components/FilteredListingsPage";

export const metadata: Metadata = {
  title: "Residential Plots for Sale in Bareilly – BDA & Freehold",
  description:
    "Explore residential plots in Bareilly along Dohra Road, Bisalpur Road, Pilibhit Bypass, and Greater Bareilly BDA belt.",
  alternates: { canonical: "/plots/" },
};

export default function PlotsPage({
  searchParams,
}: {
  searchParams: Promise<{ locality?: string; q?: string; bhk?: string }>;
}) {
  return (
    <FilteredListingsPage
      intent="plots"
      title="Residential Plots in Bareilly"
      subtitle="Freehold and BDA-zone residential plots across Bareilly's active growth corridors."
      searchParamsPromise={searchParams}
    />
  );
}
