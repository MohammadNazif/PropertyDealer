"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

interface MapFacadeProps {
  query: string;
  label: string;
}

/**
 * Click-to-load Google Maps facade.
 * Prevents loading heavy map scripts/iframes on initial page load,
 * protecting both LCP and INP while keeping CLS at 0 via fixed aspect-ratio.
 */
export function MapFacade({ query, label }: MapFacadeProps) {
  const [loaded, setLoaded] = useState(false);
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-video">
      {loaded ? (
        <iframe
          src={mapUrl}
          title={`Map of ${label}`}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          <img
            src="/images/placeholder-map.svg"
            width={800}
            height={450}
            alt={`Location map preview for ${label}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/15">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#181a14] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MapPin className="h-4 w-4 text-[#d9f25c]" />
              View Interactive Map
            </button>
          </div>
        </>
      )}
    </div>
  );
}
