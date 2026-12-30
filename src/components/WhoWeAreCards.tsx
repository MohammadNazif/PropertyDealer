import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";

/**
 * Concave Bottom-Right Cutout Notch with Lime-Yellow Arrow Button.
 * 1px overlap on the outer corner eliminates subpixel seam lines.
 */
function CornerNotchButton() {
  return (
    <div
      className="pointer-events-none absolute -bottom-px -right-px z-30 flex items-end justify-end"
      aria-hidden="true"
    >
      {/* Top concave fillet curve */}
      <svg
        className="pointer-events-none absolute -top-[23px] right-0 h-[24px] w-[24px]"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" fill="#faf9f5" />
      </svg>

      {/* Left concave fillet curve */}
      <svg
        className="pointer-events-none absolute bottom-0 -left-[23px] h-[24px] w-[24px]"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" fill="#faf9f5" />
      </svg>

      {/* Corner cap housing the circular lime button */}
      <div className="flex h-[62px] w-[62px] items-end justify-end rounded-tl-[24px] bg-[#faf9f5] pb-1 pr-1">
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#eefc7a] text-[#171b10] transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#e5f85a] group-hover:shadow-sm">
          <ArrowUpRight className="h-4 w-4 stroke-[2.2] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
        </span>
      </div>
    </div>
  );
}

export function WhoWeAreCards() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* CARD 01: "What we do" — Deep Olive-Black (#171b10) */}
      <RevealOnScroll className="h-full">
        <Link
          href="/properties/"
          className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#171b10] p-5 text-white transition-shadow duration-200 hover:shadow-md sm:min-h-[340px] sm:p-6"
        >
          <div>
            <span className="font-mono text-[11px] font-medium tracking-wider text-white/85">
              01.
            </span>
            <div className="mt-3 h-px w-full bg-white/25" />
          </div>

          <div className="relative z-10 pr-14">
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-white">
              What we do
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/75">
              We maintain transparency across Bareilly real estate by curating
              verified flats, houses, and plots with UP RERA clarity.
            </p>
            <span className="mt-4 inline-block text-xs font-semibold text-[#eefc7a]">
              Explore Listings →
            </span>
          </div>

          <CornerNotchButton />
        </Link>
      </RevealOnScroll>

      {/* CARD 02: "Our impact" — Bright Lime-Yellow (#eefc7a) */}
      <RevealOnScroll delayMs={80} className="h-full">
        <Link
          href="/bareilly/"
          className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[26px] bg-[#eefc7a] p-5 text-[#171b10] transition-shadow duration-200 hover:shadow-md sm:min-h-[340px] sm:p-6"
        >
          <div className="relative z-10">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#171b10]">
              02.
            </span>
            <div className="mt-3 h-px w-full bg-black/20" />
          </div>

          <div className="relative z-10 mt-4">
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#171b10]">
              Our impact
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#171b10]/80">
              We help Bareilly buyers and investors navigate 10+ priority
              localities with real price bands and BDA scheme tracking.
            </p>
            <span className="mt-3 inline-block text-xs font-semibold text-[#171b10]">
              See Localities →
            </span>
          </div>

          {/* Seamless Photorealistic Cutout Building (transparent PNG) */}
          <div className="pointer-events-none absolute bottom-0 left-0 h-[165px] w-[78%]">
            <img
              src="/images/card-building-cutout.png"
              width={900}
              height={820}
              alt="Modern Bareilly architectural apartment building"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-bottom-left"
            />
          </div>

          <CornerNotchButton />
        </Link>
      </RevealOnScroll>

      {/* CARD 03: "Core values" — Full-Bleed Dark Photo Overlay */}
      <RevealOnScroll delayMs={160} className="h-full">
        <Link
          href="/circle-rates-bareilly/"
          className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#1c1b18] p-5 text-white transition-shadow duration-200 hover:shadow-md sm:min-h-[340px] sm:p-6"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
            width={800}
            height={500}
            alt="Architectural house and Bareilly circle rate guide"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/85" />

          <div className="relative z-10">
            <span className="font-mono text-[11px] font-medium tracking-wider text-white/85">
              03.
            </span>
            <div className="mt-3 h-px w-full bg-white/25" />
          </div>

          <div className="relative z-10 pr-14">
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-white">
              Core values
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/85">
              Honest pros &amp; cons, dated circle-rate references, and zero
              exaggerated return claims for Bareilly families.
            </p>
            <span className="mt-4 inline-block text-xs font-semibold text-[#eefc7a]">
              Discover More →
            </span>
          </div>

          <CornerNotchButton />
        </Link>
      </RevealOnScroll>
    </div>
  );
}
