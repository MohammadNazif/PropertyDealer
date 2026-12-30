import type { Metadata } from "next";
import { CheckCircle2, FileCheck2, PhoneCall, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PostPropertyForm } from "@/components/PostPropertyForm";
import { Card } from "@/components/ui/card";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "List Your Property Free in Bareilly – Owners & Agents",
  description:
    "Post your flat, independent house, or residential plot in Bareilly for free. Quick verification, UP RERA & BDA badges, and direct buyer inquiries.",
  alternates: { canonical: "/post-property/" },
};

const FLOW_STEPS = [
  {
    step: "01",
    title: "Submit Details Free (2 Mins)",
    desc: "Share locality, area, expected price, and BDA/RERA details—zero listing fee.",
    icon: FileCheck2,
  },
  {
    step: "02",
    title: "Quick Verification Call",
    desc: "Our Bareilly desk verifies phone & basic ownership/approval status within 24 hours.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Go Live on BareillyHomes",
    desc: "Your property appears on Bareilly search & locality pages with clean SEO.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Direct Buyer Inquiries",
    desc: "Receive genuine site-visit requests via Call & WhatsApp—no spam.",
    icon: PhoneCall,
  },
];

export default function PostPropertyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "List Property Free", path: "/post-property/" },
        ])}
      />

      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f25c] px-4 py-1 text-xs font-bold text-[#141610]">
          100% Free for Bareilly Owners &amp; Verified Agents
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#141610] sm:text-4xl">
          List Your Property in Bareilly for Free
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
          Reach genuine homebuyers and plot investors across Civil Lines,
          Rajendra Nagar, Pilibhit Bypass, and Dohra Road.
        </p>
      </div>

      {/* How the Free Flow Works */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FLOW_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.step} className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-stone-400">
                  {item.step}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <h2 className="mt-3 text-sm font-bold text-[#141610]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {item.desc}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Multi-Step Free Property Form */}
      <div className="mx-auto mt-8 max-w-3xl">
        <PostPropertyForm />
      </div>
    </div>
  );
}
