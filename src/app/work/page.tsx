import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Examples } from "../examples";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_IDENTITY as site } from "@/lib/routes";

export const metadata = {
  title: "Live Website & WhatsApp Booking Demos",
  description:
    "Try three interactive website and WhatsApp booking examples for a dental/skin clinic, property agency and wedding photographer in India.",
  alternates: { canonical: "/work" },
};

export default function Work(){
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "NextScale Interactive Website & WhatsApp Booking Demos",
    url: `${site.domain}/work`,
    description: metadata.description,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Demos",path:"/work"}]))}}/>
    <Examples/>
    <section className="chapter"><div className="wrap invitation">
      <div className="label">Your booking process</div>
      <h2>What would your<br/>customers <em>ask?</em></h2>
      <Link className="pill" href="/start?plan=whatsapp">Plan a booking flow <ArrowUpRight/></Link>
    </div></section>
  </>
}
