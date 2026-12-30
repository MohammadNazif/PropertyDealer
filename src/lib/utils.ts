import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatInrPrice(amount: number): string {
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(1).replace(/\.0$/, "")} Lakh`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const SITE_CONFIG = {
  name: "BareillyHomes",
  tagline: "Bareilly's Hyperlocal Property Search & Market Authority",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bareillyhomes.in",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919800000000",
  phoneDisplay: "+91 98000 00000",
  email: "hello@bareillyhomes.in",
  address: "Civil Lines, Bareilly, Uttar Pradesh 243001",
};
