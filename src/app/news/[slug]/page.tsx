import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Card } from "@/components/ui/card";
import { BAREILLY_NEWS_ITEMS } from "@/data/editorial";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/utils";

export async function generateStaticParams() {
  return BAREILLY_NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = BAREILLY_NEWS_ITEMS.find((n) => n.slug === slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/news/${item.slug}/` },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = BAREILLY_NEWS_ITEMS.find((n) => n.slug === slug);
  if (!item) notFound();

  const newsSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.summary,
    datePublished: item.publishedAt,
    dateModified: item.publishedAt,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "News", path: "/news/" },
          { name: item.title, path: `/news/${item.slug}/` },
        ])}
      />
      <JsonLd data={newsSchema} />

      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/news/" className="hover:text-teal-700">
          News
        </Link>{" "}
        / <span className="font-medium text-slate-800">{item.category}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_340px]">
        <article className="space-y-5">
          <header>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              {item.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {item.title}
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Published: {item.date} • {item.readTime} • Source: {item.sourceNote}
            </p>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-800">
              {item.summary}
            </p>
          </header>

          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Related Bareilly Resource
            </p>
            <Link
              href={item.relatedPath}
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
            >
              {item.relatedLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Questions About This Update?
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Connect with our Bareilly property desk for verified locality &amp;
              BDA insights.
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
