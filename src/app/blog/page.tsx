import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { BlogListClient } from "@/components/BlogListClient";
import { JsonLd } from "@/components/JsonLd";
import { BAREILLY_BLOG_POSTS } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Bareilly Real Estate Blog – BDA Schemes, UP RERA, Circle Rates & Guides",
  description:
    "Data-backed Bareilly real estate articles: Greater Bareilly BDA schemes, UP RERA verification, stamp duty, locality comparisons, and market trends.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />

      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600">
        <BookOpen className="h-4 w-4 text-[#141610]" />
        Bareilly Property Research &amp; Guides
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#141610] sm:text-4xl">
        Bareilly Real Estate Blog
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
        Structured, verified guides on BDA schemes, UP RERA compliance, circle
        rates, and neighborhood comparisons across Bareilly.
      </p>

      <div className="mt-8">
        <BlogListClient posts={BAREILLY_BLOG_POSTS} />
      </div>
    </div>
  );
}
