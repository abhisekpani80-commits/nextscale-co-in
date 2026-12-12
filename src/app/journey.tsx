"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, CalendarDays, Clock3, Search } from "lucide-react";
import Link from "next/link";

const chapters = [
  ["Content & search","It starts with a question.","A patient needs an evening appointment. We turn the questions your team hears every day into posts, ads and pages that answer them.","/services#content"],
  ["Web design","Give them a reason to stay.","Show your opening hours and first visit fee where people can see them. A single tap carries their request into WhatsApp.","/services#website"],
  ["WhatsApp booking","Keep the conversation going.","An automatic reply collects a preferred time after hours. Your team gets the details in one message and confirms the slot.","/work"],
];

export function Journey(){
  const [active,set] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const rows = Array.from(root.current!.querySelectorAll("article"));
    const update = () => {
      const focus = window.innerHeight*.54;
      const index = rows.filter(row=>row.getBoundingClientRect().top < focus).length-1;
      set(Math.max(0,index));
    };
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)};
  },[]);
  return <section className="chapter" id="services">
    <div className="wrap journey" ref={root}>
      <div className="scene" aria-hidden="true">
        <div className="label">A patient’s journey · 0{active+1} / 03</div>
        <div className="screen" key={active}>
          {active===0?<><Search/><b>Dentist open after 6 pm near me</b><small>Bright Dental · Open until 7 pm</small></>:
           active===1?<><Clock3/><b>Evening appointments</b><small>Mon to Fri · 5 pm to 7 pm</small><small>First visit · ₹500</small><strong>Request a time <ArrowUpRight/></strong></>:
           <><MessageCircle/><b>Is Tuesday at 6 still available?</b><small><CalendarDays/> We’ll check with reception and confirm here in the morning.</small></>}
        </div>
        <div className="progress"><span style={{width:((active+1)*100/3)+"%"}}/></div>
      </div>
      <div>{chapters.map(([name,q,detail,href],i)=><article key={name} data-focus={i===active}>
        <div className="label">0{i+1} / {name}</div><h2>{q}</h2><p>{detail}</p>
        <Link href={href} className="under">{i===2?"Try the demo":"Explore "+name.toLowerCase()} <ArrowUpRight/></Link>
      </article>)}</div>
    </div>
  </section>
}
