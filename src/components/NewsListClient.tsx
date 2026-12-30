"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { NewsItem } from "@/data/editorial";

const CATEGORIES = [
  "All",
  "BDA & Awas Vikas",
  "UP RERA",
  "Infrastructure",
  "Circle Rates",
] as const;

export function NewsListClient({ items }: { items: NewsItem[] }) {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selected === cat
                ? "bg-[#181a14] text-white"
                : "border border-stone-200 bg-white text-stone-700 hover:border-[#141610]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Feed */}
      <div className="mt-6 space-y-5">
        {filtered.map((item) => (
          <Card key={item.id} className="p-6 transition hover:border-stone-400">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#d9f25c] px-3 py-1 text-xs font-semibold text-[#141610]">
                {item.category}
              </span>
              <span className="text-xs text-stone-500">
                {item.date} • {item.readTime}
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-[#141610]">
              <Link href={`/news/${item.slug}/`} className="hover:underline">
                {item.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              {item.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3 text-xs">
              <span className="text-stone-500">Source: {item.sourceNote}</span>
              <Link
                href={`/news/${item.slug}/`}
                className="inline-flex items-center gap-1 font-bold text-[#141610] hover:underline"
              >
                Read full update <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
