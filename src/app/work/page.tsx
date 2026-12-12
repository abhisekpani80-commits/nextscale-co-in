import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Examples } from "../examples";
export const metadata = {title:"Interactive booking demos",description:"Try three website and WhatsApp booking examples for a clinic, property agency and wedding photographer.",alternates:{canonical:"/work"}};

export default function Work(){
  return <>
    <Examples/>
    <section className="chapter"><div className="wrap invitation">
      <div className="label">Your booking process</div>
      <h2>What would your<br/>customers <em>ask?</em></h2>
      <Link className="pill" href="/start?plan=whatsapp">Plan a booking flow <ArrowUpRight/></Link>
    </div></section>
  </>
}
