import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import type { Listing } from "@/data/bareilly";
import { PropertyImage } from "./PropertyImage";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface ListingCardProps {
  listing: Listing;
  isAboveFold?: boolean;
}

export function ListingCard({ listing, isAboveFold = false }: ListingCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md">
      <Link
        href={`/property/${listing.slug}/`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-stone-100"
      >
        <PropertyImage
          publicId={listing.heroImagePublicId}
          alt={listing.title}
          width={800}
          height={600}
          isLcp={isAboveFold}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="verified">
            <ShieldCheck className="mr-1 h-3 w-3 text-[#d9f25c]" />
            {listing.listedBy}
          </Badge>
          {listing.reraId && <Badge variant="rera">UP RERA</Badge>}
          {listing.bdaApproved && <Badge variant="bda">BDA Approved</Badge>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xl font-bold tabular-nums text-[#141610]">
            {listing.priceDisplay}
          </p>
          <span className="text-xs font-medium text-stone-500 tabular-nums">
            {listing.areaSqft.toLocaleString("en-IN")} sq ft
          </span>
        </div>

        <Link
          href={`/property/${listing.slug}/`}
          className="mt-1.5 line-clamp-2 text-base font-bold text-[#141610] group-hover:underline"
        >
          {listing.title}
        </Link>

        <p className="mt-2 flex items-center gap-1 text-sm text-stone-600">
          <MapPin className="h-4 w-4 shrink-0 text-[#141610]" />
          <Link
            href={`/bareilly/${listing.localitySlug}/`}
            className="hover:underline"
          >
            {listing.localityName}, Bareilly
          </Link>
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500">
          <span>
            {listing.bhk ? `${listing.bhk} BHK` : listing.propertyType.toUpperCase()} •{" "}
            {listing.ownership}
          </span>
          <Link
            href={`/property/${listing.slug}/`}
            aria-label={`View ${listing.title}`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610] transition group-hover:scale-110"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
