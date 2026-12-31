"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";
import { Card } from "@/components/ui/card";

const GUIDES = [
  {
    title: "Bareilly Circle Rates & UP Stamp Duty Guide",
    titleHi: "बरेली सर्किल रेट और यूपी स्टांप ड्यूटी गाइड",
    summary:
      "How circle rates on Pilibhit Bypass, Dohra Road, and Rajendra Nagar impact your total registration cost.",
    summaryHi:
      "पीलीभीत बाईपास, दोहरा रोड और राजेंद्र नगर के सर्किल रेट आपके रजिस्ट्री खर्च को कैसे प्रभावित करते हैं।",
    href: "/circle-rates-bareilly/",
    tag: "Registry & Costs",
    tagHi: "रजिस्ट्री व खर्च",
  },
  {
    title: "BDA Schemes Tracker: Greater Bareilly & Ramganga Nagar",
    titleHi: "BDA योजनाएं: ग्रेटर बरेली और रामगंगा नगर ट्रैकर",
    summary:
      "Track Bareilly Development Authority residential plot lotteries, rates, and sector highlights.",
    summaryHi:
      "बरेली विकास प्राधिकरण (BDA) के आवासीय प्लॉट, लॉटरी, रेट और सेक्टर अपडेट देखें।",
    href: "/bda-schemes/",
    tag: "BDA Schemes",
    tagHi: "BDA योजनाएं",
  },
  {
    title: "How to Check UP RERA & BDA Approval in Bareilly",
    titleHi: "बरेली में UP RERA और BDA अप्रूवल कैसे जांचें?",
    summary:
      "Step-by-step legal checklist covering UP RERA ID, BDA layout sanction, Khatauni, and Section 143.",
    summaryHi:
      "UP RERA नंबर, BDA लेआउट स्वीकृति, खतौनी और धारा 143 जांचने की पूरी कानूनी चेकलिस्ट।",
    href: "/blog/how-to-check-up-rera-and-bda-approval-in-bareilly/",
    tag: "Legal & RERA",
    tagHi: "कानूनी व RERA",
  },
  {
    title: "Civil Lines vs. Rajendra Nagar vs. Pilibhit Bypass",
    titleHi: "सिविल लाइंस बनाम राजेंद्र नगर बनाम पीलीभीत बाईपास",
    summary:
      "Compare Bareilly's top 3 residential pockets by price, connectivity, lifestyle, and appreciation.",
    summaryHi:
      "कीमत, कनेक्टिविटी और जीवनशैली के आधार पर बरेली के शीर्ष 3 इलाकों की तुलना करें।",
    href: "/blog/civil-lines-vs-rajendra-nagar-vs-pilibhit-bypass-bareilly/",
    tag: "Locality Comparison",
    tagHi: "इलाका तुलना",
  },
];

export function GuidesClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-[#141610] sm:text-4xl">
          {isHi
            ? "बरेली प्रॉपर्टी खरीदने की गाइड (Buying Guides)"
            : "Bareilly Property Buying Guides"}
        </h1>
        <LanguageToggle />
      </div>
      <p className="mt-2 text-base text-stone-600">
        {isHi
          ? "बरेली में घर या प्लॉट खरीदने से पहले UP RERA, BDA और रजिस्ट्री की सही जानकारी पाएं।"
          : "Practical, UP RERA-aware guides to help Bareilly buyers and investors make confident decisions."}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Card key={g.title} className="flex flex-col justify-between p-6">
            <div>
              <span className="inline-block rounded-full bg-[#d9f25c] px-3 py-0.5 text-xs font-bold text-[#141610]">
                {isHi ? g.tagHi : g.tag}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#141610]">
                {isHi ? g.titleHi : g.title}
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                {isHi ? g.summaryHi : g.summary}
              </p>
            </div>
            <Link
              href={g.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#141610] hover:underline"
            >
              {isHi ? "गाइड पढ़ें" : "Read Guide"} <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
