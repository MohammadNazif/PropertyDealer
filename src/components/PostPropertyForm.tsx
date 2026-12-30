"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ImagePlus, ShieldCheck, X } from "lucide-react";
import { PRIORITY_LOCALITIES } from "@/data/bareilly";
import { getSupabaseClient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchableSelect } from "@/components/ui/searchable-select";

const STEPS = [
  "1. Basic Info",
  "2. Location & Specs",
  "3. Legal & Details",
  "4. Contact & Submit",
];

export function PostPropertyForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1
  const [listedBy, setListedBy] = useState<"Owner" | "Agent" | "Builder">("Owner");
  const [intent, setIntent] = useState<"buy" | "rent" | "plots">("buy");
  const [propertyType, setPropertyType] = useState("Flat / Apartment");

  // Step 2
  const [localitySlug, setLocalitySlug] = useState("civil-lines");
  const [addressLandmark, setAddressLandmark] = useState("");
  const [priceInr, setPriceInr] = useState("");
  const [negotiable, setNegotiable] = useState(true);
  const [areaValue, setAreaValue] = useState("");
  const [areaUnit, setAreaUnit] = useState("sq ft");
  const [bhk, setBhk] = useState("3");
  const [facing, setFacing] = useState("East");
  const [possessionStatus, setPossessionStatus] = useState("Ready to Move");

  // Step 3
  const [ownership, setOwnership] = useState("Freehold");
  const [bdaApproved, setBdaApproved] = useState(false);
  const [reraId, setReraId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<Array<{ file: File; previewUrl: string }>>([]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      setError("Maximum 5 photos allowed per property.");
      return;
    }

    const validFiles = selected.slice(0, remaining).filter((file) => {
      if (!file.type.startsWith("image/")) return false;
      if (file.size > 5 * 1024 * 1024) {
        setError("Each photo must be under 5 MB.");
        return false;
      }
      return true;
    });

    if (selected.length > remaining) {
      setError("Only up to 5 photos can be uploaded. Extra files were skipped.");
    }

    const nextItems = validFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...nextItems]);
    e.target.value = "";
  }

  function removePhoto(index: number) {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  }

  // Step 4
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [consent, setConsent] = useState(true);

  function nextStep() {
    setError(null);
    if (step === 1) {
      if (!addressLandmark.trim() || !priceInr || !areaValue) {
        setError("Please enter landmark/address, expected price, and area.");
        return;
      }
    }
    if (step === 2) {
      if (!title.trim() || !description.trim()) {
        setError("Please provide a short property title and description.");
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!contactName.trim() || contactPhone.trim().length < 10) {
      setError("Please enter your name and a valid 10-digit mobile number.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy and verification terms.");
      return;
    }

    setSubmitting(true);
    try {
      const uploadedPhotoUrls: string[] = [];
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

      if (
        photos.length > 0 &&
        cloudName &&
        cloudName !== "your-cloud-name" &&
        uploadPreset &&
        uploadPreset !== "your-unsigned-preset"
      ) {
        for (const item of photos) {
          const formData = new FormData();
          formData.append("file", item.file);
          formData.append("upload_preset", uploadPreset);
          const res = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            { method: "POST", body: formData }
          );
          if (res.ok) {
            const data = (await res.json()) as { secure_url?: string };
            if (data.secure_url) uploadedPhotoUrls.push(data.secure_url);
          }
        }
      }

      const supabase = getSupabaseClient();
      if (supabase) {
        const { error: dbError } = await supabase
          .from("property_submissions")
          .insert({
            listed_by: listedBy,
            intent,
            property_type: propertyType,
            locality_slug: localitySlug,
            address_landmark: addressLandmark.trim(),
            price_inr: Number(priceInr),
            negotiable,
            area_value: Number(areaValue),
            area_unit: areaUnit,
            bhk: intent === "plots" ? null : Number(bhk),
            facing,
            possession_status: possessionStatus,
            ownership,
            bda_approved: bdaApproved,
            rera_id: reraId.trim() || null,
            title: title.trim(),
            description: description.trim(),
            photo_urls: uploadedPhotoUrls,
            contact_name: contactName.trim(),
            contact_phone: contactPhone.trim(),
            consent_accepted: true,
          });
        if (dbError) throw dbError;
      }
      setSubmitted(true);
    } catch {
      setError("Could not submit right now. Please try again or contact us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <Card className="p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-[#141610]">
          Property Submitted for Free Verification!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
          Thank you, <strong>{contactName}</strong>. Our Bareilly verification
          team will call you on <strong>{contactPhone}</strong> within 24 hours
          to confirm details and publish your listing for free.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/properties/"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#181a14] px-6 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
          >
            Browse Bareilly Properties
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(0);
            }}
            className="inline-flex min-h-[44px] items-center rounded-full border border-stone-300 px-6 py-2.5 text-sm font-semibold text-[#141610] hover:bg-[#f2f1ea]"
          >
            Post Another Property
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      {/* Progress Pills */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-stone-200 pb-4">
        {STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => idx < step && setStep(idx)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              step === idx
                ? "bg-[#181a14] text-white"
                : idx < step
                  ? "bg-[#d9f25c] text-[#141610]"
                  : "bg-[#f2f1ea] text-stone-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                I am a
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["Owner", "Agent", "Builder"] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setListedBy(role)}
                    className={`min-h-[44px] rounded-2xl border px-2 text-xs font-semibold transition sm:text-sm ${
                      listedBy === role
                        ? "border-[#141610] bg-[#181a14] text-white"
                        : "border-stone-200 bg-[#faf9f5] text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                I want to
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { id: "buy", label: "Sell" },
                  { id: "rent", label: "Rent / Lease" },
                  { id: "plots", label: "Sell Plot" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIntent(item.id as "buy" | "rent" | "plots")}
                    className={`min-h-[44px] rounded-2xl border px-2 text-xs font-semibold transition sm:text-sm ${
                      intent === item.id
                        ? "border-[#141610] bg-[#d9f25c] text-[#141610]"
                        : "border-stone-200 bg-[#faf9f5] text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="block text-xs font-bold uppercase tracking-wider text-stone-500">
                Property Type
              </p>
              <SearchableSelect
                className="mt-2"
                ariaLabel="Property Type"
                searchable={false}
                value={propertyType}
                onChange={setPropertyType}
                options={[
                  { value: "Flat / Apartment", label: "Flat / Apartment" },
                  { value: "Builder Floor", label: "Builder Floor" },
                  { value: "Independent House / Villa", label: "Independent House / Villa" },
                  { value: "Residential Plot", label: "Residential Plot" },
                  { value: "Commercial Shop / Office", label: "Commercial Shop / Office" },
                ]}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="block text-xs font-semibold text-stone-700">
                Bareilly Locality
              </p>
              <SearchableSelect
                className="mt-1"
                ariaLabel="Bareilly Locality"
                searchable
                searchPlaceholder="Search Bareilly locality..."
                value={localitySlug}
                onChange={setLocalitySlug}
                options={[
                  ...PRIORITY_LOCALITIES.map((loc) => ({
                    value: loc.slug,
                    label: loc.name,
                    sublabel: loc.pricePerSqft,
                  })),
                  { value: "other-bareilly", label: "Other Bareilly Area" },
                ]}
              />
            </div>

            <div>
              <label htmlFor="landmark" className="block text-xs font-semibold text-stone-700">
                Colony / Road / Landmark *
              </label>
              <input
                id="landmark"
                type="text"
                value={addressLandmark}
                onChange={(e) => setAddressLandmark(e.target.value)}
                placeholder="e.g., Near Butler Plaza / Sector 4"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="price" className="block text-xs font-semibold text-stone-700">
                Expected {intent === "rent" ? "Monthly Rent" : "Price"} (₹ INR) *
              </label>
              <input
                id="price"
                type="number"
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                placeholder={intent === "rent" ? "e.g., 15000" : "e.g., 6500000"}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
              />
              <label className="mt-1.5 flex items-center gap-2 text-xs text-stone-600">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={(e) => setNegotiable(e.target.checked)}
                  className="accent-[#141610]"
                />
                Price is negotiable
              </label>
            </div>

            <div>
              <label htmlFor="area" className="block text-xs font-semibold text-stone-700">
                Plot / Built-up Area *
              </label>
              <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                <input
                  id="area"
                  type="number"
                  value={areaValue}
                  onChange={(e) => setAreaValue(e.target.value)}
                  placeholder="e.g., 1450"
                  className="min-h-[44px] flex-1 rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
                />
                <SearchableSelect
                  className="w-full sm:w-36"
                  ariaLabel="Area unit"
                  searchable={false}
                  value={areaUnit}
                  onChange={setAreaUnit}
                  options={[
                    { value: "sq ft", label: "sq ft" },
                    { value: "sq yd (Gaj)", label: "sq yd (Gaj)" },
                    { value: "sq m", label: "sq m" },
                  ]}
                />
              </div>
            </div>

            {intent !== "plots" && (
              <div>
                <p className="block text-xs font-semibold text-stone-700">
                  Configuration (BHK)
                </p>
                <SearchableSelect
                  className="mt-1"
                  ariaLabel="Configuration BHK"
                  searchable={false}
                  value={bhk}
                  onChange={setBhk}
                  options={[
                    { value: "1", label: "1 BHK" },
                    { value: "2", label: "2 BHK" },
                    { value: "3", label: "3 BHK" },
                    { value: "4", label: "4+ BHK" },
                  ]}
                />
              </div>
            )}

            <div>
              <p className="block text-xs font-semibold text-stone-700">
                Facing &amp; Possession
              </p>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <SearchableSelect
                  ariaLabel="Facing"
                  searchable={false}
                  value={facing}
                  onChange={setFacing}
                  options={[
                    { value: "East", label: "East" },
                    { value: "North", label: "North" },
                    { value: "North-East", label: "North-East" },
                    { value: "West", label: "West" },
                    { value: "South", label: "South" },
                  ]}
                />
                <SearchableSelect
                  ariaLabel="Possession Status"
                  searchable={false}
                  value={possessionStatus}
                  onChange={setPossessionStatus}
                  options={[
                    { value: "Ready to Move", label: "Ready to Move" },
                    { value: "Under Construction", label: "Under Construction" },
                  ]}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="block text-xs font-semibold text-stone-700">
                  Ownership Type
                </p>
                <SearchableSelect
                  className="mt-1"
                  ariaLabel="Ownership Type"
                  searchable={false}
                  value={ownership}
                  onChange={setOwnership}
                  options={[
                    { value: "Freehold", label: "Freehold" },
                    { value: "BDA Allotted", label: "BDA Allotted" },
                    { value: "Leasehold", label: "Leasehold" },
                  ]}
                />
              </div>

              <div>
                <label htmlFor="rera" className="block text-xs font-semibold text-stone-700">
                  UP RERA ID (if applicable)
                </label>
                <input
                  id="rera"
                  type="text"
                  value={reraId}
                  onChange={(e) => setReraId(e.target.value)}
                  placeholder="e.g., UPRERAPRJ... (optional for resale)"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={bdaApproved}
                onChange={(e) => setBdaApproved(e.target.checked)}
                className="h-4 w-4 accent-[#141610]"
              />
              BDA (Bareilly Development Authority) approved colony / map
            </label>

            <div>
              <label htmlFor="title" className="block text-xs font-semibold text-stone-700">
                Listing Headline *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 3 BHK East-Facing Builder Floor in Rajendra Nagar"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="desc" className="block text-xs font-semibold text-stone-700">
                Property Description &amp; Key Highlights *
              </label>
              <textarea
                id="desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention road width, parking, nearby schools/hospitals, and reason for selling/renting..."
                className="mt-1 w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 py-2.5 text-sm"
              />
            </div>

            {/* Property Photos Upload (Max 5) */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-stone-700">
                  Property Photos (Optional, Max 5)
                </p>
                <span className="rounded-full bg-[#f2f1ea] px-2.5 py-0.5 text-[11px] font-bold text-[#141610]">
                  {photos.length} / 5 added
                </span>
              </div>

              <label
                className={`mt-2 flex min-h-[96px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-[#faf9f5] p-4 text-center transition hover:border-[#141610] ${
                  photos.length >= 5 ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <ImagePlus className="h-5 w-5 text-stone-600" />
                <span className="mt-1 text-xs font-semibold text-[#141610]">
                  {photos.length >= 5
                    ? "Maximum 5 photos reached"
                    : "Click to upload property photos (JPG, PNG, WebP • max 5 MB each)"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={photos.length >= 5}
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>

              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                  {photos.map((item, idx) => (
                    <div
                      key={item.previewUrl}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-200 bg-stone-100"
                    >
                      <img
                        src={item.previewUrl}
                        alt={`Property preview ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      {idx === 0 && (
                        <span className="absolute bottom-1 left-1 rounded-full bg-[#d9f25c] px-2 py-0.5 text-[10px] font-bold text-[#141610]">
                          Cover
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removePhoto(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#181a14]/85 text-white hover:bg-[#181a14]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-[#d9f25c]/25 p-4 text-xs text-[#141610]">
              <p className="flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-4 w-4" />
                100% Free Listing — Zero Posting Fee
              </p>
              <p className="mt-1 text-stone-700">
                We verify basic ownership/phone details before publishing so
                Bareilly buyers trust your listing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cname" className="block text-xs font-semibold text-stone-700">
                  Your Full Name *
                </label>
                <input
                  id="cname"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g., Amit Agarwal"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
                />
              </div>

              <div>
                <label htmlFor="cphone" className="block text-xs font-semibold text-stone-700">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  id="cphone"
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-[#faf9f5] px-3 text-sm"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 text-xs text-stone-600">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#141610]"
              />
              <span>
                I confirm these property details are accurate and consent to
                verification contact per the Privacy Policy (DPDP Act).
              </span>
            </label>
          </div>
        )}

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <div className="flex items-center justify-between border-t border-stone-200 pt-4">
          {step > 0 ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => s - 1)}
            >
              ← Back
            </Button>
          ) : (
            <span className="text-xs font-semibold text-stone-500">
              Free for Bareilly Owners &amp; Agents
            </span>
          )}

          {step < 3 ? (
            <Button type="button" variant="primary" onClick={nextStep}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Free Property"}
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
