import Link from "next/link";
import { Building2 } from "lucide-react";
import { PRIORITY_LOCALITIES } from "@/data/bareilly";
import { SITE_CONFIG } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-[#faf9f5] text-stone-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-bold text-[#141610]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#d9f25c] text-[#141610]">
                <Building2 className="h-4 w-4" />
              </span>
              BareillyHomes
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-stone-600">
              {SITE_CONFIG.tagline}. Built with hyperlocal accuracy, UP RERA
              awareness, and transparent market data.
            </p>
            <div className="mt-4 space-y-1 text-xs text-stone-600">
              <p className="font-semibold text-[#141610]">{SITE_CONFIG.phoneDisplay}</p>
              <p>{SITE_CONFIG.email}</p>
              <p>{SITE_CONFIG.address}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141610]">
              Top Bareilly Localities
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {PRIORITY_LOCALITIES.slice(0, 5).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/bareilly/${loc.slug}/`}
                    className="hover:text-[#141610] hover:underline"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141610]">
              Explore &amp; Data
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/post-property/" className="font-semibold text-[#141610] hover:underline">
                  List Property Free
                </Link>
              </li>
              <li>
                <Link href="/properties/" className="hover:text-[#141610] hover:underline">
                  All Bareilly Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/services/property-verification-bareilly/"
                  className="font-semibold text-[#141610] hover:underline"
                >
                  Property Verification (₹5k)
                </Link>
              </li>
              <li>
                <Link href="/bda-schemes/" className="hover:text-[#141610] hover:underline">
                  BDA Schemes Tracker
                </Link>
              </li>
              <li>
                <Link href="/circle-rates-bareilly/" className="hover:text-[#141610] hover:underline">
                  Bareilly Circle Rates
                </Link>
              </li>
              <li>
                <Link href="/news/" className="hover:text-[#141610] hover:underline">
                  Bareilly Real Estate News
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#141610] hover:underline">
                  Property Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#141610]">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about/" className="hover:text-[#141610] hover:underline">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="hover:text-[#141610] hover:underline">
                  Buyer &amp; RERA Guides
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#141610] hover:underline">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-[#141610] hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#141610] hover:underline">
                  Terms &amp; RERA Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-xs leading-relaxed text-stone-500">
          <p>
            <strong>UP RERA &amp; Data Disclaimer:</strong> Indicative property
            prices, circle rates, and BDA scheme summaries are compiled from
            observable local listings and public notifications for informational
            use. Always verify UP RERA registration at{" "}
            <span className="font-semibold text-[#141610]">up-rera.in</span> and
            original title/BDA sanction documents before any transaction.
          </p>
          <p className="mt-2">
            © 2026 {SITE_CONFIG.name}. Focused exclusively on Bareilly, Uttar Pradesh.
          </p>
        </div>
      </div>
    </footer>
  );
}
