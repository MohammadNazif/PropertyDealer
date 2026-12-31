import type { Metadata } from "next";
import { CircleRatesClient } from "@/components/CircleRatesClient";

export const metadata: Metadata = {
  title: "Bareilly Circle Rates & Stamp Duty Guide",
  description:
    "Understand Bareilly circle rates, recent upward revisions on Pilibhit Bypass, Dohra Road, and Rajendra Nagar, plus UP stamp duty & registry charges.",
  alternates: { canonical: "/circle-rates-bareilly/" },
};

export default function CircleRatesPage() {
  return <CircleRatesClient />;
}
