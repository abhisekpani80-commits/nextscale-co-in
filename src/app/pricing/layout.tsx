import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design & WhatsApp Booking Pricing (INR)",
  description:
    "Clear starting prices in INR: landing pages from ₹7,500, business websites from ₹15,000, WhatsApp booking from ₹12,000, founder content from ₹6,000/mo and Google Ads from ₹5,000/mo.",
  alternates: { canonical: "/pricing" },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
