import Link from "next/link";
import { ArrowUpRight, Calculator, ClipboardCheck, MessageCircle } from "lucide-react";

export const metadata = {title:"Free tools for service businesses",description:"Create a WhatsApp link, check your booking page and calculate the cost of winning a booking. No signup required.",alternates:{canonical:"/free"}};
const tools = [
  {url:"whatsapp-link",title:"WhatsApp link maker",icon:MessageCircle,description:"Create a link with a ready-to-send enquiry for your website or Instagram bio."},
  {url:"booking-check",title:"Booking page check",icon:ClipboardCheck,description:"Walk through your site on a phone. Get a short list of changes based on what you find."},
  {url:"enquiry-calculator",title:"Cost per booking",icon:Calculator,description:"Compare your total campaign cost with enquiries and confirmed bookings."}
];

export default function Tools(){
  return <section className="wrap inner">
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
