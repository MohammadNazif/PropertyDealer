import type { Metadata } from "next";
import { FilteredListingsPage } from "@/components/FilteredListingsPage";

export const metadata: Metadata = {
  title: "Flats & Houses for Rent in Bareilly",
  description:
    "Find long-term rental flats, builder floors, and houses in Civil Lines, Rajendra Nagar, Suresh Sharma Nagar, and Pilibhit Bypass, Bareilly.",
  alternates: { canonical: "/rent/" },
};

export default function RentPage({
  searchParams,
}: {
  searchParams: Promise<{ locality?: string; q?: string; bhk?: string }>;
}) {
  return (
    <FilteredListingsPage
      intent="rent"
      title="Properties for Rent in Bareilly"
      subtitle="Family-friendly 2 BHK and 3 BHK flats, floors, and houses for rent across Bareilly."
      searchParamsPromise={searchParams}
    />
  );
}
