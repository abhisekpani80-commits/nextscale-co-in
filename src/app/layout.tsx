import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUpRight } from "lucide-react";
import { CurrencyProvider } from "@/context/currency";
import { SITE_IDENTITY as studio } from "@/lib/routes";
import { Nav } from "./studio";
import "./globals.css";
import "./studio.css";
import "./pages.css";

const geist = localFont({
  src: "../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  variable: "--geist", weight: "100 900", display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(studio.domain),
  title: { default: "NextScale | Web Design & WhatsApp Booking in India", template: "%s | NextScale" },
  description:
    "Mobile-first websites, WhatsApp appointment booking, founder content and Google Ads for service businesses in India. Transparent INR pricing from ₹7,500.",
  authors: [{ name: studio.founder, url: `${studio.domain}/about` }],
  creator: studio.legalName,
  publisher: studio.legalName,
  keywords: [
    "web design India",
    "WhatsApp booking automation",
    "service business website India",
    "clinic website design",
    "landing page design India",
    "Google Ads for service businesses",
    "Abhisek Pani",
    "NextScale",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: studio.domain,
    siteName: "NextScale",
    title: "NextScale | Web Design & WhatsApp Booking in India",
    description:
      "Mobile-first websites, WhatsApp appointment booking, founder content and Google Ads for service businesses in India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextScale | Web Design & WhatsApp Booking in India",
    description:
      "Mobile-first websites, WhatsApp appointment booking, founder content and Google Ads for service businesses in India.",
  },
};

function Brand() {
  return <Link className="brand" href="/" aria-label="NextScale home">
    <svg width="35" height="33" viewBox="0 0 40 34" fill="currentColor" aria-hidden><path d="M0 31 10 7h8L8 31zm11 0L23 3h8L19 31zm11 0L34 3h6L30 31z"/></svg>NextScale
  </Link>
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={geist.variable}><body><CurrencyProvider>
    <header className="bar wrap"><Brand/><Nav/><Link className="pill ink" href="/start">Let’s talk <ArrowUpRight size={18}/></Link></header>
    <main>{children}</main>
    <footer className="foot"><div className="wrap">
      <div className="row"><Brand/><Link className="under" href="/start">Start a project <ArrowUpRight/></Link></div>
      <div className="row"><span>© {new Date().getFullYear()} NextScale Studio · Odisha, India</span>
      <nav aria-label="Footer"><Link href="/careers">Careers</Link><Link href="/free">Free tools</Link><Link href="/insights">Articles</Link><a href={studio.socials.linkedin}>LinkedIn</a><Link href="/legal/privacy">Privacy</Link><Link href="/legal/terms">Terms</Link></nav></div>
    </div></footer>
  </CurrencyProvider></body></html>
}
