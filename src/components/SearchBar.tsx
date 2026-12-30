"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { PRIORITY_LOCALITIES } from "@/data/bareilly";
import { Button } from "./ui/button";
import { SearchableSelect } from "./ui/searchable-select";

export function SearchBar({ initialLocality = "" }: { initialLocality?: string }) {
  const router = useRouter();
  const [intent, setIntent] = useState<"buy" | "rent" | "plots">("buy");
  const [locality, setLocality] = useState(initialLocality);
  const [q, setQ] = useState("");

  const localityOptions = useMemo(
    () => [
      { value: "", label: "All Bareilly Localities", sublabel: "Search city-wide" },
      ...PRIORITY_LOCALITIES.map((loc) => ({
        value: loc.slug,
        label: loc.name,
        sublabel: loc.pricePerSqft,
      })),
    ],
    []
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (locality) params.set("locality", locality);
    if (q.trim()) params.set("q", q.trim());

    const base = intent === "buy" ? "/buy/" : intent === "rent" ? "/rent/" : "/plots/";
    const qs = params.toString();
    router.push(qs ? `${base}?${qs}` : base);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="rounded-3xl border border-stone-200 bg-white p-3 shadow-xs sm:p-4"
    >
      <div className="mb-3 flex gap-2">
        {(["buy", "rent", "plots"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setIntent(tab)}
            className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-bold capitalize transition ${
              intent === tab
                ? "bg-[#181a14] text-white"
                : "bg-[#f2f1ea] text-stone-700 hover:bg-stone-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-2.5 md:grid-cols-[1fr_1.3fr_auto]">
        <SearchableSelect
          options={localityOptions}
          value={locality}
          onChange={setLocality}
          placeholder="All Bareilly Localities"
          searchPlaceholder="Search Civil Lines, Rajendra Nagar..."
          searchable
          ariaLabel="Select Bareilly locality"
          variant="pill"
        />

        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search 2 BHK, 3 BHK, BDA plot, Civil Lines..."
          aria-label="Search keyword"
          className="min-h-[44px] rounded-full border border-stone-300 bg-[#faf9f5] px-4 text-sm text-[#141610] focus:border-[#141610] focus:outline-none"
        />

        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          <Search className="h-4 w-4" />
          Search
        </Button>
      </div>
    </form>
  );
}
