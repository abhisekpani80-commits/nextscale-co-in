import Link from "next/link";
import { ArrowUpRight, Globe2, MessagesSquare, PencilLine, Plus, Search } from "lucide-react";
import { offers, fee } from "../offers";
import { breadcrumbJsonLd, faqJsonLd, serviceCatalogJsonLd } from "@/lib/seo";

const services = [
  {id:"website", icon:Globe2, title:"Website design", question:"People visit, but few get in touch.",
    body:"We put the service, price and next step where visitors can find them on a phone. A landing page suits a single offer. A full site gives visitors separate pages to compare services.", ids:["landing","website"]},
  {id:"whatsapp", icon:MessagesSquare,title:"WhatsApp booking", question:"You miss enquiries after closing.",
    body:"We map the questions a receptionist would ask, then build a short automatic reply flow. Your team sees the request, including a preferred time, and confirms the booking.", ids:["whatsapp"]},
  {id:"content", icon:PencilLine,title:"Founder content", question:"Your best ideas stay on calls.",
    body:"Bring a recent customer question to a monthly interview. We shape your answer into LinkedIn posts with examples from your work. You review every draft before it goes out.",ids:["content"]},
  {id:"search", icon:Search,title:"Google Ads", question:"You need enquiries in a specific area.",
    body:"Choose one service and one location. We write the ads, review the searches that trigger them and identify which clicks turn into conversations.",ids:["search"]},
];

const serviceFaqs = [
  {
    q: "Should I start with a landing page or a full business website?",
    a: "Choose a landing page (from ₹7,500) if you are promoting one core service or running local ads. Choose a five-page business website (from ₹15,000) when buyers need separate pages to compare treatments, fees, and locations before enquiring.",
  },
  {
    q: "Can you connect WhatsApp booking to an existing website?",
    a: "Yes. WhatsApp booking (from ₹12,000) works with both new NextScale websites and existing sites by replacing empty chat links with service-specific prefilled messages and an automated after-hours reply flow.",
  },
] as const;

export default function Services(){
  return <section className="wrap inner">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceCatalogJsonLd())}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Services",path:"/services"}]))}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd(serviceFaqs))}}/>
    <div className="label"><i/> Services</div>
    <h1>Where are you<br/><em>losing people?</em></h1>
    <div className="serviceList">
      {services.map(({id,icon:Icon,title,question,body,ids})=><article key={id} id={id}>
        <div className="label"><Icon size={21}/> {title}</div>
        <div><h3>{question}</h3><p>{body}</p>
          {offers.filter(o=>ids.includes(o.id)).map(o=><Link className="lineLink" key={o.id} href={"/pricing#"+o.id}>
            <span>{o.name}</span><small>From {fee(o)}</small><ArrowUpRight size={19}/>
          </Link>)}
        </div>
      </article>)}
    </div>
    <div className="list">
      {serviceFaqs.map(({q,a})=><details key={q}>
        <summary>{q}<Plus/></summary>
        <p>{a}</p>
      </details>)}
    </div>
    <Link className="pill" href="/start">Help me choose <ArrowUpRight/></Link>
  </section>
}
