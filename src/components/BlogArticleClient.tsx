"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ListOrdered } from "lucide-react";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";
import { LeadForm } from "@/components/LeadForm";
import { Card } from "@/components/ui/card";
import type { BlogPost } from "@/data/editorial";

export function BlogArticleClient({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const content = isHi ? post.hi : post;

  return (
    <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_340px]">
      <article className="space-y-8">
        {/* Article Header */}
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block rounded-full bg-[#d9f25c] px-3.5 py-1 text-xs font-bold text-[#141610]">
              {content.category}
            </span>
            <LanguageToggle />
          </div>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#141610] sm:text-4xl">
            {content.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
            <span>
              {isHi ? "लेखक:" : "By"}{" "}
              <strong className="text-[#141610]">{post.author}</strong> (
              {post.authorRole})
            </span>
            <span>•</span>
            <span>
              {isHi ? "अंतिम अपडेट:" : "Last updated:"} {post.updatedAt}
            </span>
            <span>•</span>
            <span>{content.readTime}</span>
          </div>

          {/* Cover Visual */}
          <div className="mt-5 overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 aspect-[16/9]">
            <img
              src={post.coverImage}
              width={1200}
              height={675}
              alt={content.title}
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-5 text-base leading-relaxed text-stone-700">
            {content.excerpt}
          </p>
        </header>

        {/* Key Takeaways Box */}
        {content.keyTakeaways.length > 0 && (
          <Card className="border-stone-200 bg-[#f2f1ea] p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#141610]">
              {isHi ? "मुख्य बिंदु (Key Takeaways)" : "Key Takeaways"}
            </h2>
            <ul className="mt-3 space-y-2">
              {content.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-stone-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#141610]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* In-Page Table of Contents */}
        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <ListOrdered className="h-4 w-4 text-[#141610]" />
            {isHi ? "विषय सूची (Table of Contents)" : "Table of Contents"}
          </div>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {content.sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="font-medium text-[#141610] hover:underline"
                >
                  {sec.heading}
                </a>
              </li>
            ))}
            {content.faqs.length > 0 && (
              <li>
                <a
                  href="#faqs"
                  className="font-medium text-[#141610] hover:underline"
                >
                  {isHi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
                </a>
              </li>
            )}
          </ul>
        </Card>

        {/* Structured Article Sections */}
        <div className="space-y-8">
          {content.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#141610]">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-700 sm:text-base">
                {sec.body}
              </p>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-3 space-y-2 rounded-2xl border border-stone-200 bg-white p-5">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-stone-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#141610]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <caption className="border-b border-stone-200 bg-[#f2f1ea] px-4 py-2.5 text-left text-xs font-bold text-[#141610]">
                      {sec.table.caption}
                    </caption>
                    <thead className="border-b border-stone-200 bg-[#faf9f5] text-xs uppercase text-stone-600">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {sec.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cell}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? "font-semibold text-[#141610]"
                                  : "text-stone-700"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Dedicated FAQ Section */}
        {content.faqs.length > 0 && (
          <section id="faqs" className="scroll-mt-24 space-y-3">
            <h2 className="text-2xl font-bold text-[#141610]">
              {isHi
                ? "अक्सर पूछे जाने वाले सवाल (FAQs)"
                : "Frequently Asked Questions"}
            </h2>
            <div className="space-y-3">
              {content.faqs.map((faq) => (
                <Card key={faq.question} className="p-5">
                  <h3 className="text-sm font-bold text-[#141610]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {faq.answer}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Related Locality Guide Link */}
        {post.relatedLocalitySlug && (
          <Card className="flex flex-wrap items-center justify-between gap-4 bg-[#181a14] p-6 text-white">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#d9f25c]">
                {isHi ? "संबंधित बरेली इलाका गाइड" : "Related Bareilly Locality Guide"}
              </p>
              <p className="mt-1 text-base font-bold">
                {isHi
                  ? "कीमतें, कनेक्टिविटी और सत्यापित प्रॉपर्टी देखें"
                  : "Explore prices, connectivity & verified listings"}
              </p>
            </div>
            <Link
              href={`/bareilly/${post.relatedLocalitySlug}/`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#d9f25c] px-5 py-2 text-xs font-bold text-[#141610] hover:bg-[#cde944]"
            >
              {isHi ? "इलाका गाइड खोलें" : "Open Locality Guide"}{" "}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Card>
        )}

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-[#141610]">
              {isHi ? "अन्य बरेली प्रॉपर्टी गाइड" : "More Bareilly Property Guides"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Card key={rel.slug} className="p-5">
                  <span className="rounded-full bg-[#f2f1ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#141610]">
                    {isHi ? rel.hi.category : rel.category}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[#141610]">
                    <Link href={`/blog/${rel.slug}/`} className="hover:underline">
                      {isHi ? rel.hi.title : rel.title}
                    </Link>
                  </h3>
                  <Link
                    href={`/blog/${rel.slug}/`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#141610] hover:underline"
                  >
                    {isHi ? "गाइड पढ़ें" : "Read guide"}{" "}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Sticky Sidebar Inquiry */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Card className="p-5">
          <h2 className="text-lg font-bold text-[#141610]">
            {isHi
              ? "बरेली प्रॉपर्टी सलाह चाहिए?"
              : "Need Bareilly Property Advice?"}
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            {isHi
              ? "UP RERA जांच, BDA प्लॉट या बरेली के इलाकों के बारे में पूछें।"
              : "Ask about UP RERA verification, BDA plots, or locality options in Bareilly."}
          </p>
          <div className="mt-4">
            <LeadForm />
          </div>
        </Card>
      </aside>
    </div>
  );
}
