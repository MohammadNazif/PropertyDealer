import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Card } from "@/components/ui/card";
import { BAREILLY_BLOG_POSTS } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bareilly Real Estate Blog – Buying Tips, RERA, Circle Rates & Trends",
  description:
    "Expert articles on buying property in Bareilly: UP RERA verification, BDA plots, stamp duty, locality comparisons, and market snapshots.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />

      <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
        <BookOpen className="h-4 w-4" />
        Hyperlocal Insights &amp; Buyer Education
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Bareilly Property Blog
      </h1>
      <p className="mt-2 max-w-2xl text-base text-slate-600">
        In-depth, data-backed articles covering legal checks, UP RERA, circle
        rates, and locality comparisons for Bareilly buyers and investors.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {BAREILLY_BLOG_POSTS.map((post) => (
          <Card key={post.slug} className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-800">
                  {post.category}
                </span>
                <span className="text-slate-500">
                  {post.readTime} • {post.updatedAt}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="hover:text-teal-700"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={`/blog/${post.slug}/`}
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
            >
              Read article <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
