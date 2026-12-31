"use client";

import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";
import { LeadForm } from "@/components/LeadForm";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BDA_SCHEMES } from "@/data/editorial";

export function BdaSchemesClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <article className="space-y-6">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-stone-600">
              {isHi
                ? "अंतिम अपडेट: दिसंबर 2026 • स्वतंत्र BDA डायरेक्टरी व ट्रैकर"
                : "Last updated: December 2026 • Independent BDA Directory & Tracker"}
            </p>
            <LanguageToggle />
          </div>

          <h1 className="mt-2 text-3xl font-bold text-[#141610] sm:text-4xl">
            {isHi
              ? "बरेली में BDA योजनाएं: ग्रेटर बरेली और रामगंगा नगर"
              : "BDA Schemes in Bareilly: Greater Bareilly & Ramganga Nagar"}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-stone-700">
            {isHi
              ? "बरेली विकास प्राधिकरण (BDA) की योजनाएं नियोजित सेक्टर, चौड़ी सड़कें और साफ आवंटन टाइटल प्रदान करती हैं। नीचे सक्रिय और रीसेल BDA योजनाओं, अनुमानित रेट और जांच के बिंदु देखें।"
              : "Bareilly Development Authority (BDA) schemes provide planned sectors, wide roads, and clear allotment titles. Browse active and resale BDA schemes, indicative rates, and verification tips below."}
          </p>
        </header>

        {/* Directory Cards */}
        <div className="space-y-4">
          {BDA_SCHEMES.map((scheme) => {
            const loc = isHi ? scheme.hi : scheme;
            return (
              <Card key={scheme.slug} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="bda">{loc.authority}</Badge>
                  <span className="rounded-full bg-[#d9f25c] px-3 py-0.5 text-xs font-bold text-[#141610]">
                    {loc.status}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-[#141610]">
                  {loc.name}
                </h2>
                <p className="mt-1 text-xs text-stone-500">
                  {isHi ? "स्थान:" : "Location:"} {loc.location} •{" "}
                  {loc.propertyTypes}
                </p>
                <p className="mt-2 text-sm font-bold tabular-nums text-[#141610]">
                  {isHi ? "अनुमानित दर:" : "Indicative Rate:"}{" "}
                  {scheme.indicativeRate}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-stone-700">
                  {loc.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#141610]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Independent Advisory Disclaimer */}
        <Card className="border-amber-200 bg-amber-50/60 p-5 text-xs leading-relaxed text-amber-950">
          <p className="flex items-center gap-1.5 font-bold">
            <ShieldAlert className="h-4 w-4 text-amber-700" />
            {isHi ? "स्वतंत्र सूचना अस्वीकरण" : "Independent Information Disclaimer"}
          </p>
          <p className="mt-1">
            {isHi
              ? "BareillyHomes एक स्वतंत्र बरेली प्रॉपर्टी रिसर्च प्लेटफॉर्म है और बरेली विकास प्राधिकरण (BDA) का आधिकारिक पोर्टल नहीं है। भुगतान करने से पहले हमेशा आधिकारिक BDA चैनल पर ब्रोशर तिथियां और आवंटन पत्र सत्यापित करें।"
              : "BareillyHomes is an independent Bareilly property research platform and is not an official portal of the Bareilly Development Authority (BDA). Always confirm official brochure dates, e-auction notices, and allotment letters on official BDA channels before making payments."}
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-[#141610]">
            {isHi ? "संबंधित बरेली संसाधन" : "Explore Related Bareilly Resources"}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/bareilly/pilibhit-bypass-road/"
              className="rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-[#d9f25c]"
            >
              {isHi ? "पीलीभीत बाईपास रोड" : "Pilibhit Bypass Road"}
            </Link>
            <Link
              href="/bareilly/bisalpur-road/"
              className="rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-[#d9f25c]"
            >
              {isHi ? "बीसलपुर रोड" : "Bisalpur Road"}
            </Link>
            <Link
              href="/circle-rates-bareilly/"
              className="rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-[#d9f25c]"
            >
              {isHi ? "बरेली सर्किल रेट" : "Bareilly Circle Rates"}
            </Link>
            <Link
              href="/services/property-verification-bareilly/"
              className="rounded-full border border-stone-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-[#d9f25c]"
            >
              {isHi ? "प्रॉपर्टी वेरिफिकेशन (₹5,000)" : "Verify Property (₹5,000)"}
            </Link>
          </div>
        </Card>
      </article>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Card className="p-5">
          <h2 className="text-lg font-bold text-[#141610]">
            {isHi
              ? "BDA योजना और रीसेल अलर्ट पाएं"
              : "Get BDA Scheme & Resale Alerts"}
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            {isHi
              ? "ग्रेटर बरेली, रामगंगा नगर लॉटरी या सत्यापित BDA रीसेल प्लॉट की जानकारी पाएं।"
              : "Receive updates on Greater Bareilly, Ramganga Nagar lotteries, or verified BDA-approved resale plots."}
          </p>
          <div className="mt-4">
            <LeadForm defaultIntent="plots" />
          </div>
        </Card>
      </aside>
    </div>
  );
}
