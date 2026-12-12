"use client";
import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_IDENTITY as studio } from "@/lib/routes";
import { offers, fee } from "../offers";

const budgets = ["Under ₹5,000","₹5,000 to ₹9,999","₹10,000 to ₹19,999","₹20,000 to ₹49,999","₹50,000 or more"];
const deadlines = ["As soon as possible","Within a month","In 1 to 3 months","Flexible"];
const stages = ["What do you need?","Budget and timing","About your business","Review your message"];

export function Brief({initial}:{initial:string}){
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(initial);
  const [budget, setBudget] = useState("");
  const [when, setWhen] = useState("");
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const offer = offers.find(o=>o.id===plan);
  const period = offer?.monthly ? "Monthly budget" : "Project budget";
  const message = ["Hi Abhisek, I’m "+name.trim()+".","I’m interested in "+(offer?.name ?? "help choosing a service")+".",period+" is "+budget+".","Timing: "+when+".",goal.trim()].join("\n");
  const body = encodeURIComponent(message);
  function move(next:number){
    setStep(next);
    requestAnimationFrame(()=>heading.current?.focus());
  }

  return <form className="brief" onSubmit={event=>{event.preventDefault();if(step<3)move(step+1)}}>
    <div className="label">Step {step+1} of 4</div>
    <div className="progress"><span style={{width:(step+1)*25+"%"}}/></div>
    <h2 ref={heading} tabIndex={-1}>{stages[step]}</h2>
    {step===0&&<fieldset>
      <legend className="sr-only">Choose a service</legend>
      {[...offers,{id:"help",name:"Help me decide"}].map(o=><label key={o.id} className="choice">
        <input type="radio" name="service" value={o.id} required checked={plan===o.id} onChange={()=>{setPlan(o.id);setBudget("")}}/>
        <span>{o.name}</span>{"amount" in o&&<small>From {fee(o)}</small>}
      </label>)}
    </fieldset>}
    {step===1&&<>
      <label>{period} in INR<select required value={budget} onChange={e=>setBudget(e.target.value)}>
        <option value="">Select a range</option>{budgets.map(b=><option key={b}>{b}</option>)}
      </select></label>
      {offer&&<p>{offer.name} starts at {fee(offer)}. {offer.excludes}</p>}
      <label>When do you want to start?<select required value={when} onChange={e=>setWhen(e.target.value)}>
        <option value="">Choose a timeframe</option>{deadlines.map(t=><option key={t}>{t}</option>)}
      </select></label>
    </>}
    {step===2&&<>
      <label>Your name<input type="text" autoComplete="name" required maxLength={70} pattern=".*\S.*" value={name} onChange={e=>setName(e.target.value)}/></label>
      <label>What does your business do, and what would you like to improve?
        <textarea required rows={5} maxLength={450} value={goal} onChange={e=>{e.target.setCustomValidity(e.target.value.trim()?"":"Please add your business goal.");setGoal(e.target.value)}} placeholder="I run a clinic in Pune. I want to collect appointment requests after closing."/>
      </label>
    </>}
    {step===3&&<>
      <p className="draft">{message}</p>
      <div className="actions"><a className="pill" href={"https://wa.me/"+studio.whatsappNumber+"?text="+body}>Open WhatsApp <ArrowUpRight/></a>
        <a className="under" href={"mailto:"+studio.email+"?subject=Project%20enquiry&body="+body}>Use email <ArrowUpRight/></a></div>
      <p>Press send in the app to share your brief. Nothing has been sent yet.</p>
    </>}
    <div className="row">
      {step>0&&<button type="button" className="under" onClick={()=>move(step-1)}><ArrowLeft/> Back</button>}
      {step<3&&<button type="submit" className="pill">{step===2?"Review message":"Continue"} <ArrowRight/></button>}
    </div>
  </form>
}
