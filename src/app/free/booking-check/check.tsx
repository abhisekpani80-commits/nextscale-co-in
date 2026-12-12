"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
const checks=[
  ["The first screen names my service and area.","Name the service and the place you serve in the first heading."],
  ["I can find a starting price or see how to get a quote.","Add a typical starting fee or explain which details you need to quote."],
  ["I can see when someone will reply.","Show your working hours and explain what happens after closing."],
  ["One clear button tells me how to book.","Put one booking button next to the service description."],
  ["I can enquire without typing the same details twice.","Carry the chosen service into the first message or form."],
  ["The last screen tells me whether my booking is confirmed.","Distinguish an appointment request from a confirmed slot in your reply."]
];
export function Check(){
  const [done,set]=useState<number[]>([]);
  const [results,show]=useState(false);
  const fixes=checks.filter((_,i)=>!done.includes(i));
  return results?<div aria-live="polite">
    <h2>{done.length} of {checks.length} checks passed</h2>
    {fixes.length?<ol>{fixes.map(([,fix])=><li key={fix}>{fix}</li>)}</ol>:<p>All six are covered. Ask a first-time visitor to try the same journey and watch for hesitation.</p>}
    <button className="under" onClick={()=>show(false)}>Edit answers</button>
  </div>:<>
    {checks.map(([q],i)=><label className="choice" key={q}><input type="checkbox" checked={done.includes(i)} onChange={e=>set(e.target.checked?[...done,i]:done.filter(n=>n!==i))}/>{q}</label>)}
    <button className="pill" onClick={()=>show(true)}>Show my fixes <ArrowRight/></button>
  </>
}
