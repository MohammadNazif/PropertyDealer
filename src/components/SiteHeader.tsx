"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/properties/", label: "Properties" },
  { href: "/bareilly/", label: "Localities" },
  { href: "/bda-schemes/", label: "BDA Schemes" },
  {
    href: "/services/property-verification-bareilly/",
    label: "Verify Property",
    premium: true,
  },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact", highlight: true },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="pointer-events-none sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <div className="pointer-events-auto flex h-14 items-center justify-between gap-2 rounded-full border border-stone-200/90 bg-white/95 px-3 shadow-sm backdrop-blur-md sm:px-6">
          {/* Left: Brand + Single-Row Nav Links */}
          <div className="flex min-w-0 items-center gap-5 lg:gap-7">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 text-sm font-extrabold tracking-tight text-[#141610] sm:text-base"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#d9f25c]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#141610]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3zm-7 5.4l6 3.3v6.7l-6-3.3V9.7zm8 10v-6.7l6-3.3v6.7l-6 3.3z" />
                </svg>
              </span>
              <span>bareillyhomes</span>
            </Link>

            <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#181a14] font-semibold text-white"
                        : link.premium
                          ? "border border-[#141610]/20 bg-[#eefc7a]/70 font-bold text-[#141610] hover:bg-[#d9f25c]"
                          : link.highlight
                            ? "border border-stone-300 bg-[#f2f1ea] font-semibold text-[#141610] hover:border-[#141610] hover:bg-[#d9f25c]"
                            : "text-[#141610]/80 hover:bg-[#f2f1ea] hover:text-[#141610]"
                    }`}
                  >
                    {link.premium && (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#141610]" />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Call Us + Free List Property CTA */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
              className="hidden text-xs text-stone-500 transition hover:text-[#141610] xl:inline-block"
            >
              Call Us:{" "}
              <span className="font-semibold text-[#141610]">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </a>
            <Link
              href="/post-property/"
              className="group inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#d9f25c] px-3 py-1.5 text-[11px] font-bold text-[#141610] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#cde944] hover:shadow-sm active:translate-y-0 sm:min-h-[38px] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-xs"
            >
              <span>List Property</span>
              <span className="rounded-full bg-[#181a14] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#d9f25c] sm:text-[10px]">
                Free
              </span>
              <ArrowUpRight className="hidden h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12 sm:block" />
            </Link>
          </div>
        </div>

        {/* Mobile horizontal quick-nav */}
        <nav
          className="pointer-events-auto mt-2 flex items-center gap-2 overflow-x-auto rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-stone-700 shadow-xs backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 transition ${
                  isActive
                    ? "bg-[#181a14] font-semibold text-white"
                    : link.highlight
                      ? "bg-[#f2f1ea] font-semibold text-[#141610]"
                      : "hover:text-[#141610]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
