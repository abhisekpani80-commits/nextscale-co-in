"use client";
import { useState } from "react";
import { ArrowRight, CheckCheck, MessageCircle } from "lucide-react";
const demos = [
 ["Dental clinic","Bright Dental","Your first visit","Book a dental check-up","Can I book a check-up after work?","We’re open until 7 pm on weekdays. Would Tuesday or Thursday suit you?","Tuesday at 6, please.","I’ve sent your request to reception. They’ll confirm your appointment here."],
 ["Real estate","Cedar Homes","Riverside residences","Request a site visit","Can I see a two-bedroom flat this weekend?","Yes. Would you prefer a video tour or a visit in person?","In person on Saturday.","I’ve asked the agent for Saturday times and a map pin. They’ll reply here."],
 ["Photography","June Studio","Wedding stories","Check your date","Are you free for a winter wedding?","What date and city should I check?","14 December in Kolkata.","Thanks. The photographer will check the calendar and send you the travel quote."]
];
export function Examples(){
 const [choice,pick]=useState(0);
 const [step,go]=useState(0);
 const [,name,title,cta,...chat]=demos[choice];
 return <section className="wrap samples" id="work">
  <div className="label"><i/> Interactive work samples</div><h1>Try a <em>booking.</em></h1>
  <div className="sampleGrid"><div><p>Follow a visitor from a website to a WhatsApp conversation. Choose a business to try a different booking flow.</p>
  {demos.map(([label],i)=><button key={label} aria-pressed={choice===i} onClick={()=>{pick(i);go(0)}}>{label}<ArrowRight/></button>)}</div>
  <div className={"demo d"+choice}><div className="phone" aria-live="polite"><b><MessageCircle size={18}/>{name}</b>
   {step===0?<h3>{title}</h3>:chat.slice(0,step*2).map((msg,i)=><div className="bubble" key={msg}>{msg}{i%2===0&&<CheckCheck size={14}/>}</div>)}
   <button onClick={()=>go((step+1)%3)}>{[cta,chat[2],"Restart demo"][step]}<ArrowRight size={17}/></button>
  </div><small>Concept demo · No messages sent</small></div></div>
 </section>
}
