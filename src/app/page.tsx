import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { Sculpture } from "./sculpture";
import { Journey } from "./journey";
import { SITE_IDENTITY as site } from "@/lib/routes";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:"NextScale",url:site.domain,email:site.email,founder:{"@type":"Person",name:site.founder,url:site.domain+"/about"}})}}/>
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
    <section className="wrap invitation" id="work">
      <div className="label"><i/> Free website check</div>
      <h2>How easy is it<br/>to book <em>with you?</em></h2>
      <p>Try six checks on your phone. Get a list of fixes you can make today.</p>
      <div className="actions"><Link className="pill" href="/free/booking-check">Check my site <ArrowUpRight/></Link>
      <Link className="under" href="/pricing">See pricing <ArrowRight/></Link></div>
    </section>
  </>
}
