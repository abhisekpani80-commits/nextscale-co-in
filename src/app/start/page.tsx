import { Brief } from "./brief";
import { offers } from "../offers";
export const metadata={title:"Start a project",description:"Share your goals, budget and timing with NextScale.",alternates:{canonical:"/start"}};

export default async function Start({searchParams}:{searchParams:Promise<{plan?:string}>}){
  const {plan} = await searchParams;
  const initial = offers.find(o=>o.id===plan)?.id ?? "";
  return <section className="wrap inner intake">
    <div><div className="label"><i/> Project enquiry</div>
      <h1>Let's talk <br/><em>details.</em></h1>
      <p>Tell Abhisek what you need. You’ll review your message before opening WhatsApp or email.</p>
    </div>
    <Brief key={initial} initial={initial}/>
  </section>
}
