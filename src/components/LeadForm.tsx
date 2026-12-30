"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";
import { SITE_CONFIG } from "@/lib/utils";
import { Button } from "./ui/button";

interface LeadFormProps {
  localitySlug?: string;
  listingSlug?: string;
  listingTitle?: string;
  defaultIntent?: "buy" | "rent" | "plots";
}

export function LeadForm({
  localitySlug,
  listingSlug,
  listingTitle,
  defaultIntent = "buy",
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    listingTitle
      ? `Hi, I am interested in "${listingTitle}". Please share details and site visit availability.`
      : ""
  );
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const whatsappText = encodeURIComponent(
    listingTitle
      ? `Hi BareillyHomes, I'm interested in ${listingTitle} (${SITE_CONFIG.url}/property/${listingSlug}/).`
      : `Hi BareillyHomes, I'm looking for property in Bareilly.`
  );
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || phone.trim().length < 10) {
      setError("Please enter your name and a valid 10-digit mobile number.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy consent to submit your inquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error: dbError } = await supabase.from("leads").insert({
          name: name.trim(),
          phone: phone.trim(),
          intent: defaultIntent,
          locality_slug: localitySlug ?? null,
          listing_slug: listingSlug ?? null,
          message: message.trim() || null,
          consent_accepted: true,
        });
        if (dbError) throw dbError;
      }
      setSubmitted(true);
    } catch {
      setError("Could not submit right now. Please try WhatsApp below.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-stone-300 bg-[#d9f25c]/30 p-5 text-[#141610]">
        <div className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-5 w-5" />
          Inquiry Received
        </div>
        <p className="mt-2 text-sm text-stone-800">
          Thank you, {name}. Our Bareilly property specialist will contact you on{" "}
          <strong>{phone}</strong> shortly with verified details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="lead-name" className="block text-xs font-medium text-stone-700">
          Your Name
        </label>
        <input
          id="lead-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Rahul Sharma"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 py-2.5 text-sm text-[#141610] focus:border-[#141610] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="lead-phone" className="block text-xs font-medium text-stone-700">
          Mobile / WhatsApp Number
        </label>
        <input
          id="lead-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="10-digit mobile number"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 py-2.5 text-sm text-[#141610] focus:border-[#141610] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-xs font-medium text-stone-700">
          Requirement / Preferred Visit Time (Optional)
        </label>
        <textarea
          id="lead-message"
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g., Looking for 3 BHK in Civil Lines this weekend"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 py-2 text-sm text-[#141610] focus:border-[#141610] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2 text-xs text-stone-600">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-stone-300 accent-[#141610]"
        />
        <span>
          I agree to be contacted regarding Bareilly properties per the Privacy
          Policy. No spam.
        </span>
      </label>

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}

      <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
        {submitting ? "Sending..." : "Request Callback / Site Visit"}
      </Button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#141610] bg-[#181a14] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
      >
        <MessageCircle className="h-4 w-4 text-[#d9f25c]" />
        Chat on WhatsApp
      </a>
    </form>
  );
}
