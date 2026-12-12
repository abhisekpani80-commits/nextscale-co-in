import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight, Plus } from "lucide-react";
import { Sculpture } from "./sculpture";
import { Journey } from "./journey";
import { organizationGraphJsonLd, faqJsonLd } from "@/lib/seo";

export const metadata = {
  title: "NextScale | Web Design & WhatsApp Booking in India",
  description:
    "Turn mobile visitors into WhatsApp enquiries and confirmed bookings. Custom websites from ₹7,500, automated WhatsApp booking flows, founder content and Google Ads in India.",
  alternates: { canonical: "/" },
};

const homeFaqs = [
  {
    q: "What does NextScale build for service businesses?",
    a: "NextScale designs mobile-first websites, WhatsApp appointment booking flows, LinkedIn founder content, and local Google Ads campaigns. Everything focuses on showing your services, starting fees, and next booking step clearly on a phone.",
  },
  {
    q: "How much does a business website or WhatsApp booking flow cost in India?",
    a: "A single-offer landing page starts at ₹7,500 one-time, a five-page business website starts at ₹15,000, and an automated WhatsApp booking flow starts at ₹12,000. Monthly founder content starts at ₹6,000 and Google Ads management starts at ₹5,000.",
  },
  {
    q: "How does WhatsApp appointment booking work after hours?",
    a: "When a visitor taps your booking button, a prefilled WhatsApp message opens with the service they were viewing. An automated reply confirms your hours, collects their preferred day and time, and hands the request to your reception team to confirm.",
  },
  {
    q: "Who works with NextScale and where are you based?",
    a: "NextScale Studio is founded by product developer Abhisek Pani in Bhubaneswar, Odisha, and works remotely with clinics, real estate teams, studios, and B2B service businesses across India.",
  },
] as const;

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationGraphJsonLd())}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd(homeFaqs))}}/>
    <section className="hero wrap">
      <div className="intro">
        <div className="label"><i/> Web design & growth studio</div>
        <h1>Turn clicks<br/>into clients<em>.</em></h1>
        <p>We design websites, write content and build WhatsApp booking flows for service businesses across India.</p>
        <div className="actions">
          <Link className="pill" href="/start">Start a project <ArrowUpRight/></Link>
          <Link className="under" href="/work">See our work <ArrowRight/></Link>
        </div>
      </div>
      <Sculpture/>
      <a className="scroll label" href="#services"><ArrowDown size={16}/> Scroll to explore</a>
    </section>
    <Journey/>
    <section className="wrap inner" aria-labelledby="home-faq">
      <div className="label"><i/> Common questions</div>
      <h2 id="home-faq">Clear answers before <em>we talk.</em></h2>
      <div className="list">
        {homeFaqs.map(({q,a})=><details key={q}>
          <summary>{q}<Plus/></summary>
          <p>{a}</p>
        </details>)}
      </div>
    </section>
    <section className="wrap invitation" id="work">
      <div className="label"><i/> Free website check</div>
      <h2>How easy is it<br/>to book <em>with you?</em></h2>
      <p>Try six checks on your phone. Get a list of fixes you can make today.</p>
      <div className="actions"><Link className="pill" href="/free/booking-check">Check my site <ArrowUpRight/></Link>
      <Link className="under" href="/pricing">See pricing <ArrowRight/></Link></div>
    </section>
  </>
}
