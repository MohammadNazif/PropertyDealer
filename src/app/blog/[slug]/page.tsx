import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Card } from "@/components/ui/card";
import { BAREILLY_BLOG_POSTS } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/utils";

export async function generateStaticParams() {
  return BAREILLY_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BAREILLY_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BAREILLY_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          { name: post.title, path: `/blog/${post.slug}/` },
        ])}
      />
      <JsonLd data={articleSchema} />

      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/blog/" className="hover:text-teal-700">
          Blog
        </Link>{" "}
        / <span className="font-medium text-slate-800">{post.category}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_340px]">
        <article className="space-y-6">
          <header>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              {post.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              By {post.author} • Last updated: {post.updatedAt} • {post.readTime}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {post.excerpt}
            </p>
          </header>

          <div className="space-y-6">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-slate-900">
                  {sec.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {post.relatedLocalitySlug && (
            <Card className="p-5">
              <p className="text-sm font-semibold text-slate-900">
                Explore Related Bareilly Locality Guide
              </p>
              <Link
                href={`/bareilly/${post.relatedLocalitySlug}/`}
                className="mt-1 inline-block text-sm font-semibold text-teal-700 hover:underline"
              >
                View prices, connectivity &amp; listings →
              </Link>
            </Card>
          )}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Need Bareilly Property Advice?
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Ask about UP RERA verification, BDA plots, or locality options.
            </p>
            <div className="mt-4">
              <LeadForm />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
