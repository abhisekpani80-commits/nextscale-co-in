import Link from "next/link";
import { ArrowUpRight, Calculator, ClipboardCheck, MessageCircle } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_IDENTITY as site } from "@/lib/routes";

export const metadata = {
  title: "Free WhatsApp & Booking Tools for Service Businesses",
  description:
    "Create a prefilled WhatsApp link, run a mobile booking page check, and calculate your cost per booking in rupees. Instant browser tools with no signup.",
  alternates: { canonical: "/free" },
};

const tools = [
  {url:"whatsapp-link",title:"WhatsApp link maker",icon:MessageCircle,description:"Create a link with a ready-to-send enquiry for your website or Instagram bio."},
  {url:"booking-check",title:"Booking page check",icon:ClipboardCheck,description:"Walk through your site on a phone. Get a short list of changes based on what you find."},
  {url:"enquiry-calculator",title:"Cost per booking",icon:Calculator,description:"Compare your total campaign cost with enquiries and confirmed bookings."}
];

export default function Tools(){
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "NextScale Free Tools for Service Businesses",
    url: `${site.domain}/free`,
    description: metadata.description,
  };
  return <section className="wrap inner">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Free tools",path:"/free"}]))}}/>
    <div className="label"><i/> Free tools</div>
    <h1>Try it <em>yourself.</em></h1>
    <p>No sign-up. Your answers stay in this browser.</p>
    <div className="resourceGrid">{tools.map(({url,title,icon:Icon,description})=>
      <Link href={"/free/"+url} key={url}><Icon size={34} strokeWidth={1.55}/>
        <h3>{title}</h3><p>{description}</p><span className="under">Open tool <ArrowUpRight/></span>
      </Link>)}
    </div>
  </section>
}
