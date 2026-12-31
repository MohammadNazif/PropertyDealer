"use client";

import Link from "next/link";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";
import { Card } from "@/components/ui/card";

export function CircleRatesClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <header>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold text-stone-600">
            {isHi
              ? "अंतिम अपडेट: दिसंबर 2026 • यूपी स्टांप एवं निबंधन संदर्भ"
              : "Last updated: December 2026 • UP Stamp & Registration Reference"}
          </p>
          <LanguageToggle />
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[#141610] sm:text-4xl">
          {isHi
            ? "बरेली सर्किल रेट और रजिस्ट्री खर्च गाइड"
            : "Circle Rates in Bareilly & Registry Cost Guide"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-700">
          {isHi
            ? "सर्किल रेट (DM सर्किल रेट) सरकार द्वारा निर्धारित वह न्यूनतम मूल्यांकन है जिसके आधार पर बरेली, उत्तर प्रदेश में स्टांप ड्यूटी और रजिस्ट्रेशन शुल्क की गणना की जाती है।"
            : "A circle rate (DM circle rate) is the minimum government-notified valuation per square meter/foot on which stamp duty and registration fees are calculated in Bareilly, Uttar Pradesh."}
        </p>
      </header>

      <Card className="p-6">
        <h2 className="text-xl font-bold text-[#141610]">
          {isHi
            ? "बरेली खरीदारों के लिए मुख्य बातें"
            : "Key Takeaways for Bareilly Buyers"}
        </h2>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm text-stone-700">
          <li>
            <strong>{isHi ? "हालिया संशोधन:" : "Recent Revisions:"}</strong>{" "}
            {isHi ? (
              <>
                <Link
                  href="/bareilly/pilibhit-bypass-road/"
                  className="font-semibold text-[#141610] underline"
                >
                  पीलीभीत बाईपास रोड
                </Link>{" "}
                और{" "}
                <Link
                  href="/bareilly/dohra-road/"
                  className="font-semibold text-[#141610] underline"
                >
                  दोहरा रोड
                </Link>{" "}
                तथा{" "}
                <Link
                  href="/bareilly/rajendra-nagar/"
                  className="font-semibold text-[#141610] underline"
                >
                  राजेंद्र नगर
                </Link>{" "}
                के चुनिंदा क्षेत्रों में सर्किल रेट बढ़ने से न्यूनतम रजिस्ट्री खर्च बढ़ा है।
              </>
            ) : (
              <>
                Growth corridors such as{" "}
                <Link
                  href="/bareilly/pilibhit-bypass-road/"
                  className="font-semibold text-[#141610] underline"
                >
                  Pilibhit Bypass Road
                </Link>{" "}
                and{" "}
                <Link
                  href="/bareilly/dohra-road/"
                  className="font-semibold text-[#141610] underline"
                >
                  Dohra Road
                </Link>
                , along with select pockets like{" "}
                <Link
                  href="/bareilly/rajendra-nagar/"
                  className="font-semibold text-[#141610] underline"
                >
                  Rajendra Nagar
                </Link>
                , have experienced upward circle rate adjustments, increasing
                minimum registry outgo.
              </>
            )}
          </li>
          <li>
            <strong>{isHi ? "यूपी स्टांप ड्यूटी:" : "UP Stamp Duty:"}</strong>{" "}
            {isHi
              ? "सामान्यतः पुरुष खरीदारों के लिए 7% (महिला खरीदारों को वैधानिक सीमा तक छूट) + 1% निबंधन शुल्क। सटीक दरें igrsup.gov.in पर जांचें।"
              : "Typically 7% for male buyers (with rebates for female buyers up to statutory limits) + 1% registration charge. Always confirm exact applicable slabs at igrsup.gov.in."}
          </li>
          <li>
            <strong>
              {isHi ? "मार्केट रेट बनाम सर्किल रेट:" : "Market Rate vs. Circle Rate:"}
            </strong>{" "}
            {isHi
              ? "स्टांप ड्यूटी वास्तविक एग्रीमेंट मूल्य या अधिसूचित सर्किल रेट मूल्यांकन—जो भी अधिक हो—उस पर देय होती है।"
              : "Stamp duty is payable on whichever is higher — the actual agreement value or the notified circle rate valuation."}
          </li>
        </ul>
      </Card>
    </div>
  );
}
