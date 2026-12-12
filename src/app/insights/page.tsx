import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "./articles";
export const metadata={title:"Articles for service businesses",description:"Practical guides to WhatsApp bookings, website design and measuring the cost of an enquiry.",alternates:{canonical:"/insights"}};

export default function Insights(){
  return <section className="wrap inner">
    <div className="label"><i/> Articles</div>
    <h1>Studio <em>notes.</em></h1>
    <p>Short guides for the people who answer customer messages, manage the calendar and pay for the ads.</p>
    <div className="resourceGrid">{articles.map(a=>
      <Link key={a.slug} href={"/insights/"+a.slug}>
        <div className="label">{a.topic}</div>
        <h3>{a.title}</h3>
        <p>{a.intro}</p><span className="under">Read article <ArrowUpRight/></span>
      </Link>)}
    </div>
  </section>
}
