import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogArticleClient } from "@/components/BlogArticleClient";
import { JsonLd } from "@/components/JsonLd";
import { BAREILLY_BLOG_POSTS } from "@/data/editorial";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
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

  const relatedPosts = BAREILLY_BLOG_POSTS.filter(
    (p) => p.slug !== post.slug
  ).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          { name: post.title, path: `/blog/${post.slug}/` },
        ])}
      />
      <JsonLd data={articleSchema} />
      {post.faqs.length > 0 && <JsonLd data={buildFaqSchema(post.faqs)} />}

      <nav aria-label="Breadcrumb" className="text-xs text-stone-500">
        <Link href="/" className="hover:text-[#141610] hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/blog/" className="hover:text-[#141610] hover:underline">
          Blog
        </Link>{" "}
        / <span className="font-semibold text-[#141610]">{post.category}</span>
      </nav>

      <BlogArticleClient post={post} relatedPosts={relatedPosts} />
    </div>
  );
}
