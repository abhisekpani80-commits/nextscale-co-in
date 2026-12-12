"use client";
import { useState } from "react";
const inr = new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
export function Calculator(){
  const [inputs,set] = useState(["12000","40","8"]);
  const [spend,enquiries,bookings]=inputs.map(Number);
  const valid=inputs.every(v=>v!==""&&Number.isFinite(Number(v))&&Number(v)>=0)&&Number.isSafeInteger(enquiries)&&Number.isSafeInteger(bookings)&&bookings<=enquiries;
  return <>
    {["Total campaign spend (₹)","Unique enquiries","Confirmed bookings"].map((label,i)=>
      <label key={label}>{label}<input type="number" min="0" step={i===0?"0.01":"1"} value={inputs[i]} onChange={e=>set(inputs.map((v,j)=>j===i?e.target.value:v))}/></label>)}
    <div className="results" aria-live="polite">{valid?
      <><div>Cost per enquiry <b>{enquiries?inr.format(spend/enquiries):"No enquiries"}</b></div>
        <div>Cost per booking <b>{bookings?inr.format(spend/bookings):"No bookings"}</b></div>
        <div>Booking rate <b>{enquiries?(100*bookings/enquiries).toFixed(1)+"%":"No enquiries"}</b></div>
      </>:<p>Enter a non-negative spend and whole counts. Bookings can’t exceed enquiries.</p>}</div>
    <p>Booking rate is the share of enquiries that became confirmed bookings. Count each customer once.</p>
    <button className="under" onClick={()=>set(["","",""])}>Clear numbers</button>
  </>
}
