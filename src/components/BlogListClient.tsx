"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";
import { Card } from "@/components/ui/card";
import type { BlogPost } from "@/data/editorial";

const CATEGORIES = [
  "All",
  "BDA & Schemes",
  "Legal & UP RERA",
  "Locality Insights",
  "Buying Guide",
  "Market Trends",
] as const;

const CATEGORY_HI_MAP: Record<(typeof CATEGORIES)[number], string> = {
  All: "सभी",
  "BDA & Schemes": "BDA एवं योजनाएं",
  "Legal & UP RERA": "कानूनी एवं RERA",
  "Locality Insights": "इलाका तुलना",
  "Buying Guide": "खरीदने की गाइड",
  "Market Trends": "मार्केट ट्रेंड्स",
};

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const featured = posts.find((p) => p.featured) || posts[0];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "All" && post.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.category} ${post.hi.title} ${post.hi.excerpt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, selectedCategory, query]);

  const isHi = lang === "hi";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-stone-600">
          {isHi
            ? "भाषा चुनें: हिन्दी या English में लेख पढ़ें"
            : "Choose reading language: English or हिन्दी"}
        </p>
        <LanguageToggle />
      </div>

      {/* Featured Hero Article Card */}
      {featured && (
        <Card className="overflow-hidden border-stone-200 bg-[#f2f1ea]">
          <div className="grid items-stretch lg:grid-cols-2">
            <Link
              href={`/blog/${featured.slug}/`}
              className="relative block min-h-[240px] overflow-hidden bg-stone-200 sm:min-h-[300px]"
            >
              <img
                src={featured.coverImage}
                width={1200}
                height={700}
                alt={isHi ? featured.hi.title : featured.title}
                fetchPriority="high"
                decoding="sync"
                className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#d9f25c] px-3 py-1 text-xs font-bold text-[#141610]">
                {isHi ? "मुख्य रिपोर्ट" : "Featured Report"} •{" "}
                {isHi ? featured.hi.category : featured.category}
              </span>
            </Link>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs font-medium text-stone-500">
                  {featured.updatedAt} •{" "}
                  {isHi ? featured.hi.readTime : featured.readTime} •{" "}
                  {featured.author}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-[#141610] sm:text-3xl">
                  <Link href={`/blog/${featured.slug}/`} className="hover:underline">
                    {isHi ? featured.hi.title : featured.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {isHi ? featured.hi.excerpt : featured.excerpt}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={`/blog/${featured.slug}/`}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#181a14] px-5 py-2 text-xs font-bold text-white transition hover:bg-stone-800"
                >
                  {isHi ? "पूरी गाइड पढ़ें" : "Read Full Guide"}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610] transition-transform duration-200 group-hover:rotate-12">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Search + Category Filter Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-[#181a14] text-white"
                  : "bg-[#f2f1ea] text-stone-700 hover:bg-stone-200"
              }`}
            >
              {isHi ? CATEGORY_HI_MAP[cat] : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isHi ? "लेख खोजें..." : "Search articles..."}
            aria-label="Search blog articles"
            className="min-h-[40px] w-full rounded-full border border-stone-300 bg-[#faf9f5] pl-9 pr-4 text-xs text-[#141610] focus:border-[#141610] focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredPosts.length === 0 ? (
        <Card className="p-8 text-center text-sm text-stone-600">
          {isHi
            ? "कोई लेख नहीं मिला। कृपया फ़िल्टर बदलकर देखें।"
            : "No matching articles found. Try clearing your filter."}
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <Card
              key={post.slug}
              className="group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md"
            >
              <Link
                href={`/blog/${post.slug}/`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-stone-100"
              >
                <img
                  src={post.coverImage}
                  width={800}
                  height={500}
                  alt={isHi ? post.hi.title : post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#181a14]/90 px-3 py-0.5 text-[11px] font-semibold text-[#d9f25c]">
                  {isHi ? post.hi.category : post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-medium text-stone-500">
                    {post.updatedAt} • {isHi ? post.hi.readTime : post.readTime}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#141610] group-hover:underline">
                    <Link href={`/blog/${post.slug}/`}>
                      {isHi ? post.hi.title : post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-stone-600">
                    {isHi ? post.hi.excerpt : post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}/`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#141610] hover:underline"
                >
                  {isHi ? "लेख पढ़ें" : "Read article"}{" "}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
