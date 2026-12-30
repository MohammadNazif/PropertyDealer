import type { Metadata } from "next";
import { FilteredListingsPage } from "@/components/FilteredListingsPage";

export const metadata: Metadata = {
  title: "Buy Property in Bareilly – Flats & Independent Houses",
  description:
    "Browse verified 2 BHK, 3 BHK flats and independent houses for sale in Civil Lines, Rajendra Nagar, Pilibhit Bypass & across Bareilly.",
  alternates: { canonical: "/buy/" },
};

export default function BuyPage({
  searchParams,
}: {
  searchParams: Promise<{ locality?: string; q?: string; bhk?: string }>;
}) {
  return (
    <FilteredListingsPage
      intent="buy"
      title="Buy Flats & Independent Houses in Bareilly"
      subtitle="Verified residential listings across Bareilly with clear ownership, locality price context, and UP RERA / BDA indicators."
      searchParamsPromise={searchParams}
    />
  );
}
