import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design, WhatsApp Booking & Ads",
  description:
    "Mobile-first landing pages (from ₹7,500), business websites (from ₹15,000), WhatsApp booking flows (from ₹12,000), LinkedIn content and local Google Ads in India.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
