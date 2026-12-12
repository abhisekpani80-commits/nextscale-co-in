import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { offers, fee } from "../offers";

export default function Pricing(){
  return <section className="wrap inner">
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
    <div id="audit-gate" className="actions"><Link className="pill" href="/start">Get a custom quote <ArrowUpRight/></Link>
    <Link className="under" href="/free/enquiry-calculator">Calculate cost per booking <ArrowUpRight/></Link></div>
  </section>
}
