import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { offers, fee } from "../offers";
import { breadcrumbJsonLd, faqJsonLd, serviceCatalogJsonLd } from "@/lib/seo";

const pricingFaqs = [
  {
    q: "Are domain, hosting, and WhatsApp messaging fees included?",
    a: "Website builds cover design, copy editing, forms, and launch support. Domain registration, hosting, and third-party WhatsApp Business API messaging charges are billed separately at cost so you own every account directly.",
  },
  {
    q: "Can I combine a website build with WhatsApp booking?",
    a: "Yes. Most clinics and service businesses pair a Landing Page (from ₹7,500) or Business Website (from ₹15,000) with WhatsApp booking (from ₹12,000). We confirm the exact combined quote before you commit.",
  },
] as const;

export default function Pricing(){
  return <section className="wrap inner">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceCatalogJsonLd())}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Pricing",path:"/pricing"}]))}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd(pricingFaqs))}}/>
    <div className="label"><i/> Pricing in India</div>
    <h1>What it <em>costs.</em></h1>
    <p>Start with the job you need done. These are starting prices in rupees. We’ll confirm your total, including any applicable taxes, before you decide.</p>
    {[false,true].map(recurring=><div key={String(recurring)} className="rates">
      <h2>{recurring?"Monthly services":"One-time projects"}</h2>
      <div className="rateGrid">
        {offers.filter(o=>o.monthly===recurring).map(o=><article id={o.id} key={o.id}>
          <h3>{o.name}</h3><p>{o.pitch}</p>
          <div className="price"><small>From</small> {fee(o)}</div>
          <ul>{o.includes.map(feature=><li key={feature}><Check size={17}/>{feature}</li>)}</ul>
          <p>{o.excludes}</p>
          <Link className="under" href={"/start?plan="+o.id}>Choose this service <ArrowUpRight/></Link>
        </article>)}
      </div>
    </div>)}
    <div className="list">
      {pricingFaqs.map(({q,a})=><details key={q}>
        <summary>{q}<Plus/></summary>
        <p>{a}</p>
      </details>)}
    </div>
    <div id="audit-gate" className="actions"><Link className="pill" href="/start">Get a custom quote <ArrowUpRight/></Link>
    <Link className="under" href="/free/enquiry-calculator">Calculate cost per booking <ArrowUpRight/></Link></div>
  </section>
}
